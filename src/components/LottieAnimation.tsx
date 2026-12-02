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

    // Load Lottie JSON once per path/renderer/loop/autoplay/aspectRatio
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

      const handleReady = () => {
        if (isLoadedRef.current) return;
        isLoadedRef.current = true;
        try {
          if (prefersReduced || !shouldAutoplay) {
            anim.goToAndStop(0, true);
          }
        } catch {
          // Ignore if destroyed concurrently
        }
        readyResolveRef.current?.();
      };

      anim.addEventListener('DOMLoaded', handleReady);
      if (shouldAutoplay) {
        onIsPlayingChange?.(true);
      }

      return () => {
        anim.removeEventListener('DOMLoaded', handleReady);
        anim.destroy();
        animRef.current = null;
        isLoadedRef.current = false;
      };
    }, [path, renderer, preserveAspectRatio, loop, autoplay, active === undefined]);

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
  syncSourceRef?: React.RefObject<LottieAnimationHandle | null>;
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
 * Exact `LottiePatternAnimation` port with optional master-slave `syncSourceRef` frame locking:
 * When `syncSourceRef` is supplied, every `enterFrame` of the master character Lottie drives
 * `pantsAnim.goToAndStop(master.currentFrame, true)` synchronously so the patterned pants
 * never lag, drag, or desync from the character body.
 */
export const LottiePatternMask: React.FC<LottiePatternMaskProps> = ({
  path,
  containerRef,
  syncSourceRef,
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
  const patternTileRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(Boolean(active));
  const [patternReady, setPatternReady] = useState(false);

  // Build seamless 180x180 repeatable polka-dot tile so parallax wrapping never clips top edges
  const rebuildPattern = useCallback(() => {
    if (!patternTileRef.current) {
      patternTileRef.current = document.createElement('canvas');
    }
    const tile = patternTileRef.current;
    tile.width = 180;
    tile.height = 180;

    const ctx = tile.getContext('2d');
    if (!ctx) return;

    const b = 60;
    const y = b / 2;
    const dots = [
      { cx: 0, cy: 0, r: 20 },
      { cx: b, cy: 0, r: 20 },
      { cx: b * 2, cy: 0, r: 20 },
      { cx: b * 3, cy: 0, r: 20 },
      { cx: y, cy: b, r: 20 },
      { cx: b + y, cy: b, r: 20 },
      { cx: b * 2 + y, cy: b, r: 20 },
      { cx: -y, cy: b, r: 20 },
      { cx: 0, cy: b * 2, r: 20 },
      { cx: b, cy: b * 2, r: 20 },
      { cx: b * 2, cy: b * 2, r: 20 },
      { cx: b * 3, cy: b * 2, r: 20 },
      { cx: y, cy: b * 3, r: 20 },
      { cx: b + y, cy: b * 3, r: 20 },
      { cx: b * 2 + y, cy: b * 3, r: 20 },
      { cx: -y, cy: b * 3, r: 20 },
      { cx: 0, cy: b * 3, r: 20 },
      { cx: b, cy: b * 3, r: 20 },
      { cx: b * 2, cy: b * 3, r: 20 },
      { cx: b * 3, cy: b * 3, r: 20 },
    ];

    ctx.fillStyle = '#006CFF';
    ctx.fillRect(0, 0, 180, 180);
    ctx.fillStyle = '#00D7D2';

    dots.forEach((dot) => {
      ctx.beginPath();
      ctx.arc(dot.cx, dot.cy, dot.r, 0, Math.PI * 2);
      ctx.fill();
    });

    setPatternReady(true);
  }, []);

  const drawMaskedFrame = useCallback(() => {
    const canvas = displayCanvasRef.current;
    const tile = patternTileRef.current;
    const handle = lottieHandleRef.current;
    if (!canvas || !tile || !handle?.lottie) return;

    const lottieCanvas = handle.lottie.renderer?.canvasContext?.canvas as HTMLCanvasElement | undefined;
    if (!lottieCanvas || !lottieCanvas.width || !lottieCanvas.height) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scrollOffset = useParallax ? (window.scrollY * 0.25) % 180 : 0;
    const dx = canvas.width * lottieXPercent;
    const dy = canvas.height * lottieYPercent;
    const dw = canvas.width * lottieWidthPercent;
    const dh = dw * (lottieCanvas.height / lottieCanvas.width);

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const pattern = ctx.createPattern(tile, 'repeat');
    if (pattern) {
      ctx.save();
      ctx.translate(0, scrollOffset);
      ctx.fillStyle = pattern;
      ctx.fillRect(0, -scrollOffset, canvas.width, canvas.height + 180);
      ctx.restore();
    } else {
      ctx.fillStyle = '#006CFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(lottieCanvas, dx, dy, dw, dh);
    ctx.restore();
  }, [lottieXPercent, lottieYPercent, lottieWidthPercent, useParallax]);

  const safeResizeLottie = useCallback(() => {
    const handle = lottieHandleRef.current;
    const anim = handle?.lottie;
    if (!handle?.isReady || !anim?.isLoaded || !anim.renderer?.canvasContext?.canvas) return;
    try {
      anim.resize();
    } catch {
      // Canvas renderer not ready yet
    }
  }, []);

  useEffect(() => {
    const parent = containerRef.current;
    const syncSize = () => {
      const p = containerRef.current;
      const canvas = displayCanvasRef.current;
      if (!p || !canvas || p.clientWidth === 0 || p.clientHeight === 0) return;
      canvas.width = p.clientWidth;
      canvas.height = p.clientHeight;
      safeResizeLottie();
      rebuildPattern();
      drawMaskedFrame();
    };

    syncSize();
    let ro: ResizeObserver | null = null;
    if (parent && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(syncSize);
      ro.observe(parent);
    }
    window.addEventListener('resize', syncSize);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncSize);
    };
  }, [containerRef, rebuildPattern, drawMaskedFrame, safeResizeLottie]);

  // Master-slave frame-lock when `syncSourceRef` is provided; standalone otherwise
  useEffect(() => {
    let cancelled = false;
    let slaveAnim: AnimationItem | null = null;
    let masterAnim: AnimationItem | null = null;

    const onSlaveFrame = () => {
      if (!cancelled) drawMaskedFrame();
    };

    const onMasterFrame = () => {
      if (cancelled || !masterAnim || !slaveAnim) return;
      try {
        slaveAnim.goToAndStop(masterAnim.currentFrame, true);
        drawMaskedFrame();
      } catch {
        // Ignore transient destruction
      }
    };

    const slaveReady = lottieHandleRef.current?.ready ?? Promise.resolve();
    const masterReady = syncSourceRef?.current?.ready ?? Promise.resolve();

    Promise.all([slaveReady, masterReady]).then(() => {
      if (cancelled) return;
      slaveAnim = lottieHandleRef.current?.lottie || null;
      masterAnim = syncSourceRef?.current?.lottie || null;

      safeResizeLottie();
      if (syncSourceRef && masterAnim && slaveAnim) {
        slaveAnim.goToAndStop(masterAnim.currentFrame, true);
        drawMaskedFrame();
        masterAnim.addEventListener('enterFrame', onMasterFrame);
      } else {
        drawMaskedFrame();
        slaveAnim?.addEventListener('enterFrame', onSlaveFrame);
      }
    });

    return () => {
      cancelled = true;
      masterAnim?.removeEventListener('enterFrame', onMasterFrame);
      slaveAnim?.removeEventListener('enterFrame', onSlaveFrame);
    };
  }, [syncSourceRef, drawMaskedFrame, safeResizeLottie]);

  // Keep standalone or scroll-parallax pattern crisp
  useEffect(() => {
    if (syncSourceRef) return;
    if (!isPlaying || !patternReady) return;
    gsap.ticker.add(drawMaskedFrame);
    return () => {
      gsap.ticker.remove(drawMaskedFrame);
    };
  }, [syncSourceRef, isPlaying, patternReady, drawMaskedFrame]);

  return (
    <>
      <LottieAnimation
        ref={lottieHandleRef}
        path={path}
        renderer="canvas"
        loop={!syncSourceRef}
        autoplay={false}
        active={syncSourceRef ? undefined : active}
        useTrigger={syncSourceRef ? false : useTrigger}
        onIsPlayingChange={setIsPlaying}
        className={className}
      />
      <canvas ref={displayCanvasRef} aria-hidden="true" className={patternClassName} />
    </>
  );
};
