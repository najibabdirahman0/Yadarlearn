import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PILLAR_CARDS, PillarCard } from '../data/yadalearnData';
import { LottieAnimation } from './LottieAnimation';
import { FloatingCloudShape } from './ScallopedButton';

gsap.registerPlugin(ScrollTrigger);

interface ProgramCardsSectionProps {
  secondaryColor?: string;
  onExploreTutors: () => void;
  heroCardFlipRef: React.RefObject<HTMLDivElement | null>;
  heroCardVerticalRef: React.RefObject<HTMLDivElement | null>;
  heroCardStickyRef: React.RefObject<HTMLDivElement | null>;
}

// Reference elastic settle rotation angles per stacked card (Program-cwZ2VYOt)
const SETTLE_ANGLES = [0.01, -11, 7, -3.82];

const PillarIcon: React.FC<{ card: PillarCard }> = ({ card }) => (
  <div className="w-[6.5rem] h-[6.5rem] lg:w-[8.3125rem] lg:h-[8.3125rem] flex items-center justify-center overflow-visible">
    <LottieAnimation
      path={card.lottiePath}
      renderer="svg"
      loop
      autoplay
      className={`w-full h-full ${card.scaleClass || ''}`}
    />
  </div>
);

function mapRange(value: number, inMin: number, inMax: number, outMin: number, outMax: number) {
  const clamped = Math.max(inMin, Math.min(inMax, value));
  return outMin + ((clamped - inMin) / (inMax - inMin)) * (outMax - outMin);
}

/**
 * Exact V1 + n1 stacked pillar deck from Program-cwZ2VYOt.js:
 * - Outer height 500svh (pt-[100svh]) with pale secondary `.programs-bg` bottom 390svh
 * - 6 pure-white parallax clouds with exact reference weights/scales
 * - Synchronized 3D card flip handoff from HeroCard (rotateY 0->180) to Stacked Deck (-180->0)
 */
export const ProgramCardsSection: React.FC<ProgramCardsSectionProps> = ({
  secondaryColor = '#fff2b7',
  onExploreTutors,
  heroCardFlipRef,
  heroCardVerticalRef,
  heroCardStickyRef,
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
      const heroStickyEl = heroCardStickyRef.current;
      const vh = window.innerHeight;

      // Exact reference wt scrub: HeroCard sticky container starts at y: -50% (peeking below hero illustration)
      // and scrubs smoothly to y: 0% as the user scrolls from 0 to 100svh
      if (heroStickyEl) {
        gsap.set(heroStickyEl, { y: prefersReduced ? '0%' : '-50%' });
        ScrollTrigger.create({
          trigger: sectionEl,
          start: 'top top',
          end: () => `top top-=${vh}`,
          scrub: true,
          onUpdate: (self) => {
            if (prefersReduced) return;
            const d = (1 - self.progress) * -50;
            gsap.to(heroStickyEl, { y: `${d}%`, duration: 0.2, overwrite: 'auto' });
          },
        });
      }

      // Sticky deck container tracks y: -50% -> 0% to align dead center at handoff
      if (!prefersReduced) {
        gsap.set(stickyEl, { y: '-50%' });
        ScrollTrigger.create({
          trigger: sectionEl,
          start: 'top top',
          end: () => `top top-=${vh}`,
          scrub: true,
          onUpdate: (self) => {
            const d = (1 - self.progress) * -50;
            gsap.to(stickyEl, { y: `${d}%`, duration: 0.2, overwrite: 'auto' });
          },
        });

        gsap.set(deckFlipEl, { rotateY: -180, autoAlpha: 0 });
        if (heroFlipEl) gsap.set(heroFlipEl, { rotateY: 0, autoAlpha: 1 });
      } else {
        gsap.set(stickyEl, { y: '0%' });
        gsap.set(deckFlipEl, { rotateY: 0, autoAlpha: 1 });
        if (heroFlipEl) gsap.set(heroFlipEl, { autoAlpha: 0 });
      }

      // Synchronized 3D Flip at exact threshold `top top-=${vh}`
      ScrollTrigger.create({
        trigger: sectionEl,
        start: () => `top top-=${vh * 0.85}`,
        onEnter: () => {
          if (heroFlipEl) {
            gsap.killTweensOf(heroFlipEl);
            gsap.to(heroFlipEl, {
              rotateY: 180,
              autoAlpha: 0,
              duration: prefersReduced ? 0.01 : 0.7,
              ease: 'power2.inOut',
            });
          }
          gsap.killTweensOf(deckFlipEl);
          gsap.to(deckFlipEl, {
            rotateY: 0,
            autoAlpha: 1,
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
                  delay: 0.45,
                  duration: 1.2,
                  ease: 'elastic.out(2, 0.8)',
                }
              );
            });
          }
        },
        onLeaveBack: () => {
          if (heroFlipEl) {
            gsap.killTweensOf(heroFlipEl);
            gsap.to(heroFlipEl, {
              rotateY: 0,
              autoAlpha: 1,
              duration: prefersReduced ? 0.01 : 0.7,
              ease: 'power2.inOut',
            });
          }
          gsap.killTweensOf(deckFlipEl);
          gsap.to(deckFlipEl, {
            rotateY: -180,
            autoAlpha: 0,
            duration: prefersReduced ? 0.01 : 0.7,
            ease: 'power2.inOut',
          });

          cardSettleRefs.current.forEach((cardEl) => {
            if (!cardEl) return;
            gsap.killTweensOf(cardEl);
            gsap.to(cardEl, { rotate: 0, duration: 0.4 });
          });
        },
      });

      // Peel cards upward along `#program-services-scroll` (350svh)
      ScrollTrigger.create({
        trigger: scrollEl,
        start: 'top top',
        end: 'bottom center',
        scrub: true,
        onUpdate: (self) => {
          if (prefersReduced) return;
          const progress = self.progress;

          PILLAR_CARDS.forEach((_, idx) => {
            if (idx >= total - 1) return;
            const moveEl = cardMoveRefs.current[idx];
            const tiltEl = cardTiltRefs.current[idx];
            if (!moveEl || !tiltEl) return;

            const startP = idx / total;
            const endP = (idx + 1.2) / total;
            const local = mapRange(progress, startP, endP, 0, 1);

            gsap.to(moveEl, {
              y: `${-local * 112}%`,
              duration: 0.9,
              ease: 'elastic.out(1, 0.5)',
              overwrite: 'auto',
            });
            gsap.to(tiltEl, {
              rotate: local * 40 * Math.sign(SETTLE_ANGLES[idx] || 1),
              duration: 0.9,
              ease: 'elastic.out(1, 0.5)',
              overwrite: 'auto',
            });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [heroCardFlipRef, heroCardVerticalRef, heroCardStickyRef]);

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
          className="w-full h-screen backface-hidden overflow-hidden flex items-center justify-center will-change-transform"
        >
          <div className="card relative">
            {PILLAR_CARDS.map((card, idx) => (
              <div
                key={card.id}
                ref={(el) => {
                  cardMoveRefs.current[idx] = el;
                }}
                style={{ zIndex: PILLAR_CARDS.length - idx }}
                onPointerEnter={() => handleCardHover(idx)}
                className="w-full h-full flex items-center justify-center absolute top-0 left-0 backface-hidden will-change-transform pointer-events-auto"
              >
                <div
                  ref={(el) => {
                    cardHoverRefs.current[idx] = el;
                  }}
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
                        if (idx === 2) onExploreTutors();
                      }}
                      style={{ backgroundColor: card.bgColor }}
                      className={`flex items-center justify-between flex-col card py-9 lg:py-12 px-[1.25rem] lg:px-[3.125rem] shadow-lg will-change-transform ${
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
                        <PillarIcon card={card} />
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
    </div>
  );
};
