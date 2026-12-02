import React, { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import gsap from 'gsap';
import { LottieAnimation, LottieAnimationHandle } from './LottieAnimation';
import { FloatingCloudShape } from './ScallopedButton';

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
 * Full-Screen YadaLearn Football Preloader & Diagonal Curtain Transition:
 * - Triggers once on initial open or page refresh (never repeats on navigation/re-render).
 * - Full-bleed natural website palette (`#f3efe0` sky + YadaLearn clouds + harmonized meadow),
 *   showing the full uncropped Lottie football animation from frame 0 at natural 1.0x speed.
 * - As the kicked ball spins mid-air, camera focus follows cleanly and spin-morphs the ball into
 *   the official YadaLearn logo (`/yadalearn-logo.png`), reveals "YadaLearn", then reveals the
 *   GitHub slogan "Every Lesson a Treasure", before opening the diagonal canvas curtain iris.
 */
export const CurtainTransition = React.forwardRef<CurtainTransitionHandle, CurtainTransitionProps>(
  ({ initialPalette, onCurtain90Complete, onCurtainComplete }, ref) => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const introStageRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);

    const cameraStageRef = useRef<HTMLDivElement>(null);
    const footballLottieRef = useRef<LottieAnimationHandle>(null);
    const brandStageRef = useRef<HTMLDivElement>(null);
    const logoMorphRef = useRef<HTMLDivElement>(null);
    const brandNameRef = useRef<HTMLSpanElement>(null);
    const sloganRef = useRef<HTMLSpanElement>(null);

    const [isDoneInitial, setIsDoneInitial] = useState(false);

    // Keep callbacks in refs so parent state changes NEVER restart the initial preloader
    const on90Ref = useRef(onCurtain90Complete);
    const onCompleteRef = useRef(onCurtainComplete);
    on90Ref.current = onCurtain90Complete;
    onCompleteRef.current = onCurtainComplete;

    const hasPlayedInitialRef = useRef(false);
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
      sizeCanvases();
      window.addEventListener('resize', sizeCanvases);
      return () => window.removeEventListener('resize', sizeCanvases);
    }, [sizeCanvases]);

    // Natural, unrushed initial load / refresh preloader synchronized to Lottie enterFrame progress
    useEffect(() => {
      if (hasPlayedInitialRef.current) return;
      hasPlayedInitialRef.current = true;

      const overlay = overlayRef.current;
      const intro = introStageRef.current;
      const cameraEl = cameraStageRef.current;
      const brandStageEl = brandStageRef.current;
      const logoEl = logoMorphRef.current;
      const brandEl = brandNameRef.current;
      const sloganEl = sloganRef.current;

      if (!overlay || !intro || !cameraEl || !brandStageEl || !logoEl || !brandEl || !sloganEl) {
        return;
      }

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        gsap.set(overlay, { autoAlpha: 0, pointerEvents: 'none' });
        setIsDoneInitial(true);
        on90Ref.current();
        onCompleteRef.current();
        return;
      }

      sizeCanvases();
      const isMobile = window.innerWidth <= 1024;
      fansRef.current = [
        { angle: 0, finalAngle: 90, hasAngleCorrect: false, color: '#000000' },
        {
          angle: 0,
          finalAngle: isMobile ? 50 : 58,
          hasAngleCorrect: true,
          color: paletteRef.current.curtainFan2,
        },
      ];
      squareRef.current = { width: 0, height: 0, angle: 90 };

      gsap.set(cameraEl, { scale: 1, xPercent: 0, yPercent: 0, rotation: 0, autoAlpha: 1 });
      gsap.set(brandStageEl, { autoAlpha: 0 });
      gsap.set(logoEl, { autoAlpha: 0, scale: 0.25, rotation: -360 });
      gsap.set([brandEl, sloganEl], { autoAlpha: 0, y: 20 });

      let fired90 = false;
      let firedDone = false;
      let startedBrandSequence = false;
      let startedCameraTrack = false;
      let cancelled = false;
      let outroTl: gsap.core.Timeline | null = null;
      let attachedAnim: NonNullable<LottieAnimationHandle['lottie']> | null = null;

      const triggerBrandRevealAndCurtain = () => {
        if (cancelled || startedBrandSequence) return;
        startedBrandSequence = true;

        const tl = gsap.timeline({
          onUpdate: function () {
            const p = this.progress();
            // Curtain opens in the tail half of this timeline (after brand + slogan breathe naturally)
            if (p > 0.82 && !fired90) {
              fired90 = true;
              on90Ref.current();
            }
            if (p >= 0.94 && !firedDone) {
              firedDone = true;
              gsap.to(overlay, {
                autoAlpha: 0,
                duration: 0.3,
                onComplete: () => setIsDoneInitial(true),
              });
              onCompleteRef.current();
            }
            drawFrame();
          },
        });
        outroTl = tl;

        // Smoothly spin the focused football into the official YadaLearn emblem
        tl.to(
          cameraEl,
          {
            scale: 1.45,
            rotation: 120,
            autoAlpha: 0,
            duration: 0.55,
            ease: 'power2.inOut',
          },
          0
        );

        tl.set(brandStageEl, { autoAlpha: 1 }, 0.16);
        tl.to(
          logoEl,
          {
            rotation: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.65,
            ease: 'back.out(1.35)',
          },
          0.18
        );

        // Sequentially reveal "YadaLearn", then GitHub slogan "Every Lesson a Treasure"
        tl.to(
          brandEl,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.48,
            ease: 'expo.out',
          },
          0.58
        );
        tl.to(
          sloganEl,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            ease: 'expo.out',
          },
          0.88
        );

        // Natural pause before sweeping open the diagonal curtain fans into the site
        const maxDim = 1.15 * Math.max(window.innerWidth, window.innerHeight);
        fansRef.current.forEach((fan, idx) => {
          tl.to(
            fan,
            {
              angle: fan.finalAngle,
              ease: 'expo.inOut',
              duration: 0.95,
            },
            1.75 + idx * 0.08
          );
        });
        tl.to(
          squareRef.current,
          {
            width: maxDim,
            height: maxDim,
            angle: 0,
            ease: 'expo.inOut',
            duration: 1.05,
          },
          1.82
        );
      };

      const onEnterFrame = () => {
        if (cancelled || !attachedAnim) return;
        const frame = attachedAnim.currentFrame;

        // As the ball is kicked and spins across the pitch (~frames 275..410), camera follows naturally
        if (frame >= 275 && !startedCameraTrack) {
          startedCameraTrack = true;
          gsap.to(cameraEl, {
            scale: 1.18,
            xPercent: -2.5,
            yPercent: -2.5,
            duration: 1.6,
            ease: 'power2.out',
          });
        }

        // Trigger the spinning-ball-to-logo morph smoothly once the aerial spin completes cleanly
        if (frame >= 408 && !startedBrandSequence) {
          triggerBrandRevealAndCurtain();
        }
      };

      const startNaturalPlayback = () => {
        if (cancelled) return;
        const anim = footballLottieRef.current?.lottie;
        if (!anim) {
          triggerBrandRevealAndCurtain();
          return;
        }
        attachedAnim = anim;
        anim.setSpeed(1.0);
        anim.addEventListener('enterFrame', onEnterFrame);
        anim.addEventListener('complete', triggerBrandRevealAndCurtain);
        anim.playSegments([0, 420], true);
      };

      const readyWait = footballLottieRef.current?.ready ?? Promise.resolve();
      readyWait.then(startNaturalPlayback);

      return () => {
        cancelled = true;
        outroTl?.kill();
        if (attachedAnim) {
          attachedAnim.removeEventListener('enterFrame', onEnterFrame);
          attachedAnim.removeEventListener('complete', triggerBrandRevealAndCurtain);
        }
        if (!firedDone) {
          hasPlayedInitialRef.current = false;
        }
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const playTransition = useCallback(
      (palette: CurtainPalette, onMidpoint: () => void) => {
        const overlay = overlayRef.current;
        const intro = introStageRef.current;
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
          if (intro) tl.set(intro, { autoAlpha: 0 }, 0);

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
        className="fixed top-0 left-0 w-full h-[100dvh] z-[120] pointer-events-none"
      >
        {!isDoneInitial && (
          <div
            ref={introStageRef}
            className="fixed inset-0 w-full h-[100dvh] bg-[#f3efe0] overflow-hidden"
          >
            {/* Native Website Sky Clouds Around Scene */}
            <FloatingCloudShape
              variant={1}
              scale={0.62}
              weight={0}
              isStatic
              initScale
              className="absolute top-[7%] left-[6%] opacity-90 z-10 pointer-events-none"
            />
            <FloatingCloudShape
              variant={1}
              scale={0.72}
              weight={0}
              isStatic
              initScale
              className="absolute top-[13%] right-[7%] opacity-90 z-10 pointer-events-none"
            />
            <FloatingCloudShape
              variant={2}
              scale={0.9}
              weight={0}
              isStatic
              initScale
              className="hidden sm:block absolute bottom-[6%] left-[4%] opacity-85 z-10 pointer-events-none"
            />

            {/* Full-Viewport Blended Lottie Stage showing 100% of animation naturally */}
            <div
              ref={cameraStageRef}
              className="absolute inset-0 w-full h-full flex items-center justify-center will-change-transform origin-center z-20"
            >
              <div
                className="w-full h-full flex items-center justify-center"
                style={{
                  maskImage: 'radial-gradient(ellipse 92% 88% at 50% 50%, black 76%, transparent 100%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 92% 88% at 50% 50%, black 76%, transparent 100%)',
                }}
              >
                <LottieAnimation
                  ref={footballLottieRef}
                  path="/assets/lottie/worldcup-football.json"
                  renderer="svg"
                  preserveAspectRatio="xMidYMid meet"
                  loop={false}
                  autoplay={false}
                  className="w-full h-full lottie-clean"
                />
              </div>
            </div>

            {/* Ball Spins Into Official Logo -> Platform Name -> GitHub Slogan */}
            <div
              ref={brandStageRef}
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-30 px-6 opacity-0"
            >
              <div
                ref={logoMorphRef}
                className="w-[8.5rem] h-[8.5rem] sm:w-[11rem] sm:h-[11rem] rounded-full bg-white shadow-2xl p-3 flex items-center justify-center border-4 border-[#fdcb40] opacity-0 will-change-transform"
              >
                <img
                  src="/yadalearn-logo.png"
                  alt="YadaLearn Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              <span
                ref={brandNameRef}
                className="mt-5 font-extrabold tracking-[-0.03em] leading-none text-[#2668fd] text-[3.25rem] sm:text-[4.75rem] opacity-0"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                YadaLearn
              </span>

              <span
                ref={sloganRef}
                className="mt-2.5 text-[1.25rem] sm:text-[1.75rem] font-bold tracking-[-0.01em] text-[#fd4401] text-center opacity-0"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                Every Lesson a Treasure
              </span>
            </div>
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-[110svh] z-40 pointer-events-none"
        />
      </div>
    );
  }
);

CurtainTransition.displayName = 'CurtainTransition';
