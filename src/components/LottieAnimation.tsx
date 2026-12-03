import React, { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import lottie, { AnimationItem } from 'lottie-web';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface LottieAnimationHandle {
  play: () => void;
  pause: () => void;
  stop: () => void;
  readonly element: HTMLDivElement | null;
  readonly lottie: AnimationItem | null;
  readonly isReady: boolean;
  readonly ready: Promise<void>;
}

interface LottieAnimationProps {
  path: string;
  className?: string;
  renderer?: 'svg' | 'canvas';
  preserveAspectRatio?: string;
  loop?: boolean;
  autoplay?: boolean;
  active?: boolean;
  useTrigger?: boolean;
  onIsPlayingChange?: (playing: boolean) => void;
}

export const LottieAnimation = React.forwardRef<LottieAnimationHandle, LottieAnimationProps>(
  function LottieAnimation(
    {
      path,
      className = '',
      renderer = 'svg',
      preserveAspectRatio = 'xMidYMid meet',
      loop = true,
      autoplay = false,
      active,
      useTrigger = false,
      onIsPlayingChange,
    },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement>(null);
    const animRef = useRef<AnimationItem | null>(null);
    const isLoadedRef = useRef(false);
    const readyResolveRef = useRef<(() => void) | null>(null);
    const readyPromiseRef = useRef<Promise<void>>(
      new Promise<void>((resolve) => {
        readyResolveRef.current = resolve;
      })
    );

    const play = useCallback(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animRef.current?.goToAndStop(0, true);
        return;
      }
      animRef.current?.play();
      onIsPlayingChange?.(true);
    }, [onIsPlayingChange]);

    const pause = useCallback(() => {
      animRef.current?.pause();
      onIsPlayingChange?.(false);
    }, [onIsPlayingChange]);

    const stop = useCallback(() => {
      animRef.current?.stop();
      onIsPlayingChange?.(false);
    }, [onIsPlayingChange]);

    useImperativeHandle(
      ref,
      () => ({
        play,
        pause,
        stop,
        get element() {
          return containerRef.current;
        },
        get lottie() {
          return animRef.current;
        },
        get isReady() {
          return isLoadedRef.current;
        },
        get ready() {
          return readyPromiseRef.current;
        },
      }),
      [play, pause, stop]
    );

    // Load Lottie JSON once per path/renderer/loop/autoplay
    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      isLoadedRef.current = false;
      readyPromiseRef.current = new Promise<void>((resolve) => {
        readyResolveRef.current = resolve;
      });

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const shouldAutoplay = !prefersReduced && (autoplay || active === true);

      const anim = lottie.loadAnimation({
        container,
        renderer,
        loop,
        autoplay: shouldAutoplay,
        path,
        rendererSettings:
          renderer === 'svg'
            ? { preserveAspectRatio, progressiveLoad: false }
            : { preserveAspectRatio },
      });

      animRef.current = anim;

      const handleDataReady = () => {
        isLoadedRef.current = true;
        readyResolveRef.current?.();
        if (prefersReduced) {
          anim.goToAndStop(0, true);
        }
      };

      anim.addEventListener('data_ready', handleDataReady);
      if (shouldAutoplay) {
        onIsPlayingChange?.(true);
      }

      return () => {
        anim.removeEventListener('data_ready', handleDataReady);
        anim.destroy();
        animRef.current = null;
        isLoadedRef.current = false;
      };
    }, [path, renderer, loop, autoplay, active === undefined]);

    // Reactively sync `active` prop when controlled externally
    useEffect(() => {
      if (active === undefined) return;
      let cancelled = false;

      const sync = async () => {
        await readyPromiseRef.current;
        if (cancelled) return;
        if (active) {
          play();
        } else {
          pause();
        }
      };

      sync();
      return () => {
        cancelled = true;
      };
    }, [active, play, pause]);

    // ScrollTrigger playback when `useTrigger` is true
    useEffect(() => {
      if (!useTrigger || !containerRef.current) return;
      const el = containerRef.current;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      let st: ScrollTrigger | null = null;
      let cancelled = false;

      readyPromiseRef.current.then(() => {
        if (cancelled || !el) return;
        st = ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          onEnter: () => play(),
          onEnterBack: () => play(),
          onLeave: () => stop(),
          onLeaveBack: () => stop(),
        });
        if (st.isActive) {
          play();
        }
      });

      return () => {
        cancelled = true;
        st?.kill();
      };
    }, [useTrigger, play, stop]);

    return <div ref={containerRef} aria-hidden="true" className={className} />;
  }
);

interface LottiePatternMaskProps {
  path: string;
  containerRef: React.RefObject<HTMLDivElement | null>;
  syncToRef?: React.RefObject<LottieAnimationHandle | null>;
  className?: string;
  patternClassName?: string;
  lottieXPercent: number;
  lottieYPercent: number;
  lottieWidthPercent: number;
  active?: boolean;
  useTrigger?: boolean;
  useParallax?: boolean;
}

/**
 * Exact `LottiePatternAnimation` port from reference (`LottiePattern.js`):
 * Renders a hidden canvas-based Lottie mask and composites the cobalt-and-aqua polka dot
 * pattern strictly inside the animated garment silhouette.
 */
export const LottiePatternMask: React.FC<LottiePatternMaskProps> = ({
  path,
  containerRef,
  syncToRef,
  className = '',
  patternClassName = '',
  lottieXPercent,
  lottieYPercent,
  lottieWidthPercent,
  active,
  useTrigger = false,
  useParallax = false,
}) => {
  const lottieHandleRef = useRef<LottieAnimationHandle>(null);
  const displayCanvasRef = useRef<HTMLCanvasElement>(null);
  const patternCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(Boolean(active));
  const [patternReady, setPatternReady] = useState(false);

  // Build offscreen polka-dot pattern tile canvas matching reference PatternCanvas
  const rebuildPattern = useCallback(() => {
    const parent = containerRef.current;
    if (!parent) return;

    const w = Math.max(1, parent.clientWidth);
    const h = Math.max(1, parent.clientHeight);
    if (!patternCanvasRef.current) {
      patternCanvasRef.current = document.createElement('canvas');
    }
    const pCanvas = patternCanvasRef.current;
    pCanvas.width = w;
    pCanvas.height = h;

    const ctx = pCanvas.getContext('2d');
    if (!ctx) return;

    const stepX = 180;
    const stepY = 180;
    const b = 60;
    const y = b / 2;
    const dots = [
      { cx: 0, cy: 0, r: 20 },
      { cx: b, cy: 0, r: 20 },
      { cx: b * 2, cy: 0, r: 20 },
      { cx: y, cy: b, r: 20 },
      { cx: b + y, cy: b, r: 20 },
      { cx: b * 2 + y, cy: b, r: 20 },
      { cx: 0, cy: b * 2, r: 20 },
      { cx: b, cy: b * 2, r: 20 },
      { cx: b * 2, cy: b * 2, r: 20 },
    ];

    ctx.fillStyle = '#006CFF';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00D7D2';

    for (let row = 0; row < h + stepY; row += stepY) {
      for (let col = 0; col < w + stepX; col += stepX) {
        dots.forEach((dot) => {
          ctx.beginPath();
          ctx.arc(col + dot.cx, row + dot.cy, dot.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }

    setPatternReady(true);
  }, [containerRef]);

  const drawMaskedFrame = useCallback(() => {
    const canvas = displayCanvasRef.current;
    const pCanvas = patternCanvasRef.current;
    const handle = lottieHandleRef.current;
    if (!canvas || !pCanvas || !handle?.lottie) return;

    const masterLottie = syncToRef?.current?.lottie;
    if (masterLottie) {
      handle.lottie.goToAndStop(masterLottie.currentFrame, true);
    }

    const lottieCanvas = handle.lottie.renderer?.canvasContext?.canvas as HTMLCanvasElement | undefined;
    if (!lottieCanvas || !lottieCanvas.width || !lottieCanvas.height) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scrollOffset = useParallax ? window.scrollY * 0.25 : 0;
    const dx = canvas.width * lottieXPercent;
    const dy = canvas.height * lottieYPercent;
    const dw = canvas.width * lottieWidthPercent;
    const dh = dw * (lottieCanvas.height / lottieCanvas.width);

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(pCanvas, 0, scrollOffset % 180);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(lottieCanvas, dx, dy, dw, dh);
    ctx.restore();
  }, [lottieXPercent, lottieYPercent, lottieWidthPercent, syncToRef, useParallax]);

  useEffect(() => {
    const syncSize = () => {
      const parent = containerRef.current;
      const canvas = displayCanvasRef.current;
      if (!parent || !canvas) return;
      canvas.width = Math.max(1, parent.clientWidth);
      canvas.height = Math.max(1, parent.clientHeight);
      rebuildPattern();
      drawMaskedFrame();
    };

    syncSize();
    window.addEventListener('resize', syncSize);
    return () => window.removeEventListener('resize', syncSize);
  }, [containerRef, rebuildPattern, drawMaskedFrame]);

  useEffect(() => {
    let cancelled = false;
    lottieHandleRef.current?.ready.then(() => {
      if (!cancelled) drawMaskedFrame();
    });
    return () => {
      cancelled = true;
    };
  }, [drawMaskedFrame]);

  useEffect(() => {
    if (!isPlaying || !patternReady) return;
    gsap.ticker.add(drawMaskedFrame);
    return () => {
      gsap.ticker.remove(drawMaskedFrame);
    };
  }, [isPlaying, patternReady, drawMaskedFrame]);

  return (
    <>
      <LottieAnimation
        ref={lottieHandleRef}
        path={path}
        renderer="canvas"
        loop
        autoplay={false}
        active={active}
        useTrigger={useTrigger}
        onIsPlayingChange={setIsPlaying}
        className={className}
      />
      <canvas ref={displayCanvasRef} aria-hidden="true" className={patternClassName} />
    </>
  );
};
