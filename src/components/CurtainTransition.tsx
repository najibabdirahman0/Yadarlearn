import React, { useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

export interface CurtainPalette {
  main: string;
  curtainBg: string;
  curtainFan2: string;
  isHomeLike?: boolean;
}

export interface CurtainTransitionHandle {
  playTransition: (palette: CurtainPalette, onMidpoint: () => void) => Promise<void>;
}

interface CurtainTransitionProps {
  initialPalette: CurtainPalette;
  onCurtain90Complete: () => void;
  onCurtainComplete: () => void;
}

const degToRad = (deg: number) => (deg * Math.PI) / 180;

/**
 * Diagonal Canvas Curtain Iris Transition for YadaLearn.
 * Draws a full-viewport 2D canvas with `curtainBg`, a rotating central square (`main`),
 * and symmetrical diagonal wings (`curtainFan2` + `destination-out` offscreen mask canvas).
 */
export const CurtainTransition = React.forwardRef<CurtainTransitionHandle, CurtainTransitionProps>(
  ({ initialPalette, onCurtain90Complete, onCurtainComplete }, ref) => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);

    const on90Ref = useRef(onCurtain90Complete);
    const onCompleteRef = useRef(onCurtainComplete);
    on90Ref.current = onCurtain90Complete;
    onCompleteRef.current = onCurtainComplete;

    const paletteRef = useRef<CurtainPalette>(initialPalette);
    const squareRef = useRef({ width: 0, height: 0, angle: 90 });
    const fansRef = useRef([
      { angle: 0, finalAngle: 90, hasAngleCorrect: false, color: '#000000' },
      {
        angle: 0,
        finalAngle: typeof window !== 'undefined' && window.innerWidth <= 1024 ? 50 : 58,
        hasAngleCorrect: true,
        color: initialPalette.curtainFan2,
      },
    ]);
    const isHomeLikeRef = useRef(initialPalette.isHomeLike ?? true);

    const drawFan = useCallback(
      (
        fan: { angle: number; hasAngleCorrect: boolean; color: string },
        canvas: HTMLCanvasElement,
        ctx: CanvasRenderingContext2D
      ) => {
        const isMobile = window.innerWidth <= 1024;
        const angle = fan.angle;
        const drop = fan.hasAngleCorrect && isMobile && isHomeLikeRef.current ? 0.2 * canvas.height : 0;

        const wings = [
          {
            angle: -angle,
            x: -0.5 * canvas.width,
            y: -canvas.height + drop,
            width: canvas.width + 1,
            height: 2 * canvas.height + 1,
            ox: 0.5 * canvas.width,
            oy: canvas.height + 1 - drop,
          },
          {
            angle: angle,
            x: 0.5 * canvas.width - 1,
            y: -canvas.height + drop,
            width: canvas.width + 1,
            height: 2 * canvas.height + 1,
            ox: 0.5 * canvas.width,
            oy: canvas.height + 1 - drop,
          },
        ];

        wings.forEach((wing) => {
          ctx.save();
          ctx.translate(wing.ox, wing.oy);
          ctx.rotate(degToRad(wing.angle));
          ctx.translate(-wing.ox, -wing.oy);
          ctx.fillStyle = fan.color;
          ctx.fillRect(wing.x, wing.y, wing.width, wing.height);
          ctx.restore();
        });
      },
      []
    );

    const drawFrame = useCallback(() => {
      const canvas = canvasRef.current;
      const maskCanvas = maskCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (maskCanvas) {
        const mCtx = maskCanvas.getContext('2d');
        if (mCtx) {
          mCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
          drawFan(fansRef.current[0], maskCanvas, mCtx);
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = paletteRef.current.curtainBg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const sq = squareRef.current;
      ctx.save();
      ctx.translate(0.5 * canvas.width, 0.5 * canvas.height);
      ctx.rotate(degToRad(sq.angle));
      ctx.translate(-0.5 * canvas.width, -0.5 * canvas.height);
      ctx.fillStyle = paletteRef.current.main;
      ctx.fillRect(0.5 * (canvas.width - sq.width), 0.5 * (canvas.height - sq.height), sq.width, sq.height);
      ctx.restore();

      drawFan(fansRef.current[1], canvas, ctx);

      if (maskCanvas) {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.drawImage(maskCanvas, 0, 0);
        ctx.restore();
      }
    }, [drawFan]);

    const sizeCanvases = useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = Math.max(window.innerHeight, Math.round(window.innerHeight * 1.1));
      if (!maskCanvasRef.current) {
        maskCanvasRef.current = document.createElement('canvas');
      }
      maskCanvasRef.current.width = canvas.width;
      maskCanvasRef.current.height = canvas.height;
      drawFrame();
    }, [drawFrame]);

    useEffect(() => {
      if (overlayRef.current) {
        gsap.set(overlayRef.current, { autoAlpha: 0, pointerEvents: 'none' });
      }
      sizeCanvases();
      window.addEventListener('resize', sizeCanvases);
      return () => window.removeEventListener('resize', sizeCanvases);
    }, [sizeCanvases]);

    const playTransition = useCallback(
      (palette: CurtainPalette, onMidpoint: () => void) => {
        const overlay = overlayRef.current;
        if (!overlay) {
          onMidpoint();
          return Promise.resolve();
        }

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) {
          onMidpoint();
          on90Ref.current();
          onCompleteRef.current();
          return Promise.resolve();
        }

        paletteRef.current = palette;
        isHomeLikeRef.current = palette.isHomeLike ?? false;
        const isMobile = window.innerWidth <= 1024;
        fansRef.current = [
          { angle: 0, finalAngle: 90, hasAngleCorrect: false, color: '#000000' },
          {
            angle: 0,
            finalAngle: isMobile ? 50 : 58,
            hasAngleCorrect: true,
            color: palette.curtainFan2,
          },
        ];
        squareRef.current = { width: 0, height: 0, angle: 90 };
        sizeCanvases();

        return new Promise<void>((resolve) => {
          let midpointFired = false;
          let ninetyFired = false;
          let completeFired = false;

          const maxDim = 1.15 * Math.max(window.innerWidth, window.innerHeight);

          const tl = gsap.timeline({
            onUpdate: function () {
              const p = this.progress();
              if (p > 0.55 && !midpointFired) {
                midpointFired = true;
                onMidpoint();
              }
              if (p > 0.8 && !ninetyFired) {
                ninetyFired = true;
                on90Ref.current();
              }
              if (p >= 0.9 && !completeFired) {
                completeFired = true;
                gsap.to(overlay, {
                  autoAlpha: 0,
                  pointerEvents: 'none',
                  duration: 0.28,
                  onComplete: () => {
                    onCompleteRef.current();
                    resolve();
                  },
                });
              }
              drawFrame();
            },
          });

          tl.set(overlay, { autoAlpha: 1, pointerEvents: 'auto' }, 0);

          tl.fromTo(
            squareRef.current,
            { width: 0, height: 0, angle: 90 },
            {
              width: maxDim,
              height: maxDim,
              angle: 0,
              ease: 'expo.inOut',
              duration: 1.0,
            },
            0.04
          );

          fansRef.current.forEach((fan, idx) => {
            tl.fromTo(
              fan,
              { angle: 0 },
              {
                angle: isHomeLikeRef.current ? fan.finalAngle : 90,
                ease: 'expo.inOut',
                duration: 0.9,
              },
              idx * 0.08
            );
          });
        });
      },
      [drawFrame, sizeCanvases]
    );

    useImperativeHandle(ref, () => ({ playTransition }), [playTransition]);

    return (
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-full h-[100dvh] z-[200] pointer-events-none opacity-0"
      >
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-[110svh] pointer-events-none"
        />
      </div>
    );
  }
);

CurtainTransition.displayName = 'CurtainTransition';
