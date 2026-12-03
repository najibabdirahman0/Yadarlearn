import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PILLAR_CARDS, PillarCard } from '../data/yadalearnData';
import { LottieAnimation } from './LottieAnimation';
import { FloatingCloudShape } from './ScallopedButton';

gsap.registerPlugin(ScrollTrigger);

interface ProgramCardsSectionProps {
  secondaryColor?: string;
  onExploreTracks: () => void;
  heroCardFlipRef: React.RefObject<HTMLDivElement | null>;
  heroCardVerticalRef: React.RefObject<HTMLDivElement | null>;
}

// Elastic settle rotation angles per stacked pillar card
const SETTLE_ANGLES = [0.01, -11, 7, -3.82];

const PILLAR_ICON_PATHS: Record<
  PillarCard['iconKey'],
  { path: string; className: string }
> = {
  video: {
    path: '/assets/lottie/0Program1/0Program1-icons/01.json',
    className: 'w-auto h-[5.6525rem] lg:h-[7.4375rem] svg-scale-up-15',
  },
  aoede: {
    path: '/assets/lottie/0Program1/0Program1-icons/02.json',
    className: 'w-auto h-[6.8875rem] lg:h-[9.0625rem] svg-scale-up-15',
  },
  subjects: {
    path: '/assets/lottie/0Program1/0Program1-icons/03.json',
    className: 'w-auto h-[6.3175rem] lg:h-[8.3125rem] svg-scale-up-3',
  },
  hub: {
    path: '/assets/lottie/0Program1/0Program1-icons/04.json',
    className: 'w-auto h-[7.6475rem] lg:h-[10.0625rem] svg-scale-up-15',
  },
};

const PillarIcon: React.FC<{ iconKey: PillarCard['iconKey'] }> = ({ iconKey }) => {
  const cfg = PILLAR_ICON_PATHS[iconKey];
  return (
    <LottieAnimation
      path={cfg.path}
      renderer="svg"
      loop
      autoplay
      className={cfg.className}
    />
  );
};

/**
 * Stacked YadaLearn pillar deck:
 * - Outer height 500svh (pt-[100svh]) with pale secondary backdrop bottom 390svh
 * - 6 pure-white parallax clouds with smooth weights/scales
 * - Synchronized 3D card flip handoff from HeroCard (rotateY 0->180) to Stacked Deck (-180->0)
 * - Clean scroll peel without extra nav bars
 */
export const ProgramCardsSection: React.FC<ProgramCardsSectionProps> = ({
  secondaryColor = '#fff2b7',
  onExploreTracks,
  heroCardFlipRef,
  heroCardVerticalRef,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const stickyViewportRef = useRef<HTMLDivElement>(null);
  const deckFlipRef = useRef<HTMLDivElement>(null);

  const cardMoveRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardHoverRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardTiltRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardSettleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastPointer = useRef<{ x: number; y: number; vx: number; vy: number }>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
  });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const vx = Math.max(-25, Math.min(25, e.clientX - lastPointer.current.x));
      const vy = Math.max(-25, Math.min(25, e.clientY - lastPointer.current.y));
      lastPointer.current = { x: e.clientX, y: e.clientY, vx, vy };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const scrollEl = scrollTrackRef.current;
    const stickyEl = stickyViewportRef.current;
    const deckFlipEl = deckFlipRef.current;
    if (!sectionEl || !scrollEl || !stickyEl || !deckFlipEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = PILLAR_CARDS.length;

    const ctx = gsap.context(() => {
      const heroFlipEl = heroCardFlipRef.current;
      const heroVertEl = heroCardVerticalRef.current;

      // Hero Card sticky stage starts at yPercent: -50 (peeking ~200px above bottom fold)
      // and slides smoothly up to dead center (0%) over the first 100svh before flipping
      if (heroVertEl) {
        if (prefersReduced) {
          gsap.set(heroVertEl, { yPercent: 0 });
        } else {
          gsap.fromTo(
            heroVertEl,
            { yPercent: -50 },
            {
              yPercent: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionEl,
                start: 'top top',
                end: () => `top top-=${window.innerHeight}`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      }

      // Sticky deck container tracks y: -50% -> 0% to align dead center with Hero Card at 100svh
      if (!prefersReduced) {
        gsap.fromTo(
          stickyEl,
          { yPercent: -50 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top top',
              end: () => `top top-=${window.innerHeight}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.set(deckFlipEl, { rotateY: -180, autoAlpha: 0 });
        if (heroFlipEl) gsap.set(heroFlipEl, { rotateY: 0, autoAlpha: 1 });
      } else {
        gsap.set(stickyEl, { yPercent: 0 });
        gsap.set(deckFlipEl, { rotateY: 0, autoAlpha: 1 });
        if (heroFlipEl) gsap.set(heroFlipEl, { autoAlpha: 0 });
      }

      // Synchronized 3D Flip at exact threshold `top top-=${window.innerHeight}` (100svh)
      ScrollTrigger.create({
        trigger: sectionEl,
        start: () => `top top-=${window.innerHeight}`,
        invalidateOnRefresh: true,
        onEnter: () => {
          if (heroFlipEl) {
            gsap.killTweensOf(heroFlipEl);
            gsap.to(heroFlipEl, {
              rotateY: 180,
              duration: prefersReduced ? 0.01 : 0.7,
              ease: 'power2.inOut',
              onComplete: () => {
                gsap.set(heroFlipEl, { autoAlpha: 0 });
              },
            });
          }
          gsap.killTweensOf(deckFlipEl);
          gsap.set(deckFlipEl, { autoAlpha: 1 });
          gsap.to(deckFlipEl, {
            rotateY: 0,
            duration: prefersReduced ? 0.01 : 0.7,
            ease: 'power2.inOut',
          });

          if (!prefersReduced) {
            cardSettleRefs.current.forEach((cardEl, idx) => {
              if (!cardEl) return;
              gsap.killTweensOf(cardEl);
              gsap.fromTo(
                cardEl,
                { rotate: 0 },
                {
                  rotate: SETTLE_ANGLES[idx] || 0,
                  delay: 0.35,
                  duration: 1.1,
                  ease: 'elastic.out(1.6, 0.8)',
                }
              );
            });
          }
        },
        onLeaveBack: () => {
          if (heroFlipEl) {
            gsap.killTweensOf(heroFlipEl);
            gsap.set(heroFlipEl, { autoAlpha: 1 });
            gsap.to(heroFlipEl, {
              rotateY: 0,
              duration: prefersReduced ? 0.01 : 0.7,
              ease: 'power2.inOut',
            });
          }
          gsap.killTweensOf(deckFlipEl);
          gsap.to(deckFlipEl, {
            rotateY: -180,
            duration: prefersReduced ? 0.01 : 0.7,
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.set(deckFlipEl, { autoAlpha: 0 });
            },
          });

          cardSettleRefs.current.forEach((cardEl) => {
            if (!cardEl) return;
            gsap.killTweensOf(cardEl);
            gsap.to(cardEl, { rotate: 0, duration: 0.4 });
          });
        },
      });

      // Sequential card flow upward along `#program-services-scroll` (350svh)
      // Each full-viewport wrapper (`h-screen`) slides -100% (100vh) completely off-screen
      // while its tilt wrapper rotates ±40deg proportionally.
      if (!prefersReduced) {
        const flowTl = gsap.timeline({
          scrollTrigger: {
            trigger: scrollEl,
            start: 'top center',
            end: 'bottom bottom',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        PILLAR_CARDS.forEach((_, idx) => {
          const moveEl = cardMoveRefs.current[idx];
          const tiltEl = cardTiltRefs.current[idx];
          if (!moveEl || !tiltEl) return;

          const isLast = idx === total - 1;
          const targetY = isLast ? -66.67 : -100;
          const dir = Math.sign(SETTLE_ANGLES[idx] || 1);
          const targetRotate = (Math.abs(targetY) / 100) * 40 * dir;
          const segDuration = isLast ? 0.67 : 1;
          const segStart = idx * 0.55;

          flowTl.fromTo(
            moveEl,
            { yPercent: 0 },
            { yPercent: targetY, duration: segDuration, ease: 'none' },
            segStart
          );
          flowTl.fromTo(
            tiltEl,
            { rotate: 0 },
            { rotate: targetRotate, duration: segDuration, ease: 'none' },
            segStart
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [heroCardFlipRef, heroCardVerticalRef]);

  const handleCardHover = (idx: number) => {
    const hoverEl = cardHoverRefs.current[idx];
    if (!hoverEl) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const { vx, vy } = lastPointer.current;
    gsap.killTweensOf(hoverEl);
    gsap.fromTo(
      hoverEl,
      { x: -vx * 1.15, y: -vy * 1.15 },
      { x: 0, y: 0, duration: 1.4, ease: 'elastic.out(1.2, 0.8)' }
    );
  };

  return (
    <div
      ref={sectionRef}
      id="program-services"
      aria-label="YadaLearn Core Pillars"
      style={{ height: '500svh' }}
      className="relative pt-[100svh] top-0 left-0 w-full perspective-[1200px] z-30 pointer-events-none"
    >
      {/* Secondary Track Color Backdrop anchored below hero sky */}
      <div
        style={{ backgroundColor: secondaryColor, height: '390svh' }}
        className="w-full absolute bottom-0 left-0 transition-colors duration-700"
      />

      {/* Exact 6 Pure White Clouds matching V1 */}
      <div aria-hidden="true" className="absolute w-full h-full overflow-hidden top-0 left-0">
        <FloatingCloudShape
          variant={1}
          scale={0.95}
          weight={0}
          initScale
          className="absolute top-[calc(100svh+15.625rem+5rem)] -right-[3.5625rem]"
        />
        <FloatingCloudShape
          variant={1}
          scale={1.12}
          weight={0.2}
          className="absolute top-[calc(100svh+15.625rem+36.625rem)] -left-[10rem]"
        />
        <FloatingCloudShape
          variant={1}
          scale={0.56}
          weight={1.5}
          initScale
          className="absolute top-[calc(100svh+15.625rem+70.4375rem)] left-[10.0625rem]"
        />
        <FloatingCloudShape
          variant={1}
          scale={1.19}
          weight={0.1}
          initScale
          className="absolute top-[calc(100svh+15.625rem+113.1875rem)] right-[10.5625rem]"
        />
        <FloatingCloudShape
          variant={1}
          scale={0.56}
          weight={1.5}
          initScale
          className="absolute top-[calc(100svh+15.625rem+150.375rem)] -right-[2.5rem]"
        />
        <FloatingCloudShape
          variant={1}
          scale={1.12}
          weight={0.2}
          initScale
          className="absolute top-[calc(100svh+15.625rem+162.25rem)] -left-[9.0625rem]"
        />
      </div>

      {/* Scroll Trigger Range (`350svh`) */}
      <div
        ref={scrollTrackRef}
        id="program-services-scroll"
        style={{ height: '350svh' }}
        className="w-full absolute bottom-0 left-0 pointer-events-none"
      />

      {/* Sticky 100svh 3D Perspective Card Stack Viewport */}
      <div
        ref={stickyViewportRef}
        className="w-full h-screen sticky top-0 flex items-center justify-center perspective-[1200px] overflow-hidden"
      >
        <div
          ref={deckFlipRef}
          className="relative w-full h-screen backface-hidden overflow-hidden flex items-center justify-center will-change-transform"
        >
          {PILLAR_CARDS.map((card, idx) => (
            <div
              key={card.id}
              ref={(el) => {
                cardMoveRefs.current[idx] = el;
              }}
              style={{ zIndex: PILLAR_CARDS.length - idx }}
              className="w-full h-screen flex items-center justify-center absolute top-0 left-0 backface-hidden will-change-transform pointer-events-none"
            >
              <div
                ref={(el) => {
                  cardHoverRefs.current[idx] = el;
                }}
                onPointerEnter={() => handleCardHover(idx)}
                className="card pointer-events-auto will-change-transform"
              >
                <div
                  ref={(el) => {
                    cardTiltRefs.current[idx] = el;
                  }}
                  className="w-full h-full will-change-transform"
                >
                  <div
                    ref={(el) => {
                      cardSettleRefs.current[idx] = el;
                    }}
                    onClick={() => {
                      if (idx === 2) onExploreTracks();
                    }}
                    style={{ backgroundColor: card.bgColor }}
                    className={`flex items-center justify-between flex-col card py-11 lg:py-15 px-[1.25rem] lg:px-[3.125rem] shadow-lg will-change-transform ${
                      idx === 2 ? 'cursor-pointer' : ''
                    }`}
                  >
                    <h4
                      style={{ color: card.titleColor }}
                      className="text-center title-4"
                    >
                      {card.title}
                    </h4>

                    <div className="w-auto flex items-center justify-center my-2">
                      <PillarIcon iconKey={card.iconKey} />
                    </div>

                    <p
                      style={{ color: card.textColor }}
                      className="text-center text-body"
                    >
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
