import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProgramTrack } from '../data/yadalearnData';
import { BrandMark } from './BrandMark';
import { LottieAnimation, LottiePatternMask } from './LottieAnimation';
import {
  CtaColorVariant,
  FloatingCloudShape,
  RoundIconButton,
  ScallopedButton,
} from './ScallopedButton';
import { SplitScale } from './SplitScale';
import { ModalKind } from './Header';

gsap.registerPlugin(ScrollTrigger);

interface NextStopAndFooterProps {
  activeTrack: ProgramTrack;
  onExploreNextTrack: () => void;
  onSelectTrack: (trackId: ProgramTrack['id']) => void;
  onOpenModal: (modal: ModalKind) => void;
  onLogoColorChange?: (color: string) => void;
}

/**
 * Exact Reference Peeking Footer Characters (`Z2` in `Footer-CNemIxKX.js`):
 * Renders the character of the upcoming ("Next stop") track peeking from behind the top
 * edge of the white framed footer card.
 */
const FooterPeekCharacter: React.FC<{ activeTrackId: ProgramTrack['id'] }> = ({ activeTrackId }) => {
  const flowerWrapRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 1024 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Maps current track -> upcoming Next Stop track character matching reference Z2[n]
  const peekConfig = (() => {
    switch (activeTrackId) {
      case 'languages':
        // Next stop: IGCSE (`3-to-18` / `z2`)
        return {
          kind: 'igcse' as const,
          width: isMobile ? '14.9375rem' : '22.0625rem',
          x: isMobile ? '50%' : '18.125rem',
          y: '-1rem',
        };
      case 'igcse':
        // Next stop: Aoede (`18-to-65` / `F2`)
        return {
          kind: 'aoede' as const,
          width: isMobile ? '20.005rem' : '36.9375rem',
          x: isMobile ? '50%' : '52.9375rem',
          y: '0rem',
        };
      case 'aoede':
        // Next stop: Family Hub (`65-and-plus` / `M2`)
        return {
          kind: 'hub' as const,
          width: isMobile ? '11.128rem' : '29rem',
          x: isMobile ? '50%' : '12rem',
          y: isMobile ? '-3rem' : '-20rem',
        };
      case 'hub':
      default:
        // Next stop: Languages (`0-to-3` / `L2`)
        return {
          kind: 'languages' as const,
          width: isMobile ? '18.672rem' : '36.4375rem',
          x: isMobile ? '50%' : '48.375rem',
          y: isMobile ? '-17rem' : '-15rem',
        };
    }
  })();

  return (
    <div
      aria-hidden="true"
      className="absolute pointer-events-none max-lg:translate-x-[-50%] z-0"
      style={{
        left: peekConfig.x,
        bottom: `calc(100% + ${peekConfig.y})`,
        width: peekConfig.width,
      }}
    >
      {peekConfig.kind === 'igcse' && (
        <LottieAnimation
          path="/assets/lottie/program-3-to-18/program2-hero.json"
          renderer="svg"
          loop
          useTrigger
          className="relative h-auto z-10"
        />
      )}

      {peekConfig.kind === 'aoede' && (
        <LottieAnimation
          path="/assets/lottie/program-18-to-65/program3-hero.json"
          renderer="svg"
          loop
          useTrigger
          className="relative h-auto z-10"
        />
      )}

      {peekConfig.kind === 'hub' && (
        <LottieAnimation
          path="/assets/lottie/0Program4/guy.json"
          renderer="svg"
          loop
          useTrigger
          className="relative h-auto z-10"
        />
      )}

      {peekConfig.kind === 'languages' && (
        <div ref={flowerWrapRef} className="relative overflow-y-clip">
          <LottieAnimation
            path="/assets/lottie/program-0-to-3/kid_flower_nopants.json"
            renderer="svg"
            loop
            useTrigger
            className="absolute h-auto z-10 w-full"
          />
          <LottiePatternMask
            path="/assets/lottie/program-0-to-3/kid_flower_pants.json"
            containerRef={flowerWrapRef}
            useTrigger
            lottieXPercent={0}
            lottieYPercent={0}
            lottieWidthPercent={1}
            className="relative aspect-[493/1045] z-20 opacity-0"
            patternClassName="absolute top-0 left-0 w-full h-full z-10"
          />
        </div>
      )}
    </div>
  );
};

export const NextStopAndFooter: React.FC<NextStopAndFooterProps> = ({
  activeTrack,
  onExploreNextTrack,
  onSelectTrack,
  onOpenModal,
  onLogoColorChange,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);

  // Sync dynamic header brand tint when scrolling into Next Stop band (`Te` + `useFooterParallax`)
  useEffect(() => {
    const root = rootRef.current;
    const container = containerRef.current;
    const spacer = spacerRef.current;
    if (!root || !container || !spacer) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        const offset = spacer.offsetHeight;
        gsap.fromTo(
          container,
          { y: -offset * 0.45 },
          {
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          }
        );
      }

      if (onLogoColorChange) {
        ScrollTrigger.create({
          trigger: root,
          start: 'top top+=5%',
          end: 'bottom-=5% top',
          onEnter: () => onLogoColorChange(activeTrack.logoNextColor),
          onLeaveBack: () => onLogoColorChange('#2668fd'),
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [activeTrack.id, activeTrack.logoNextColor, onLogoColorChange]);

  const ctaVariant = activeTrack.nextCtaClass as CtaColorVariant;

  return (
    <div
      ref={rootRef}
      style={{ backgroundColor: activeTrack.nextBg }}
      className="relative max-lg:overflow-hidden transition-colors duration-700"
    >
      <div ref={containerRef} className="relative z-10 will-change-transform">
        {/* Exact Reference Next Stop Section */}
        <div
          ref={spacerRef}
          className="w-full flex flex-col justify-center items-center pt-[7.6875rem] lg:pt-[12.8125rem] pb-[17.3125rem] lg:pb-[13.9375rem] relative"
        >
          {/* 3 Pure White Scalloped Clouds (`viewBox="0 0 335 113"`) matching Te */}
          <FloatingCloudShape
            variant={2}
            scale={0.51}
            weight={0.51}
            initScale
            className="absolute top-[0rem] left-[3rem] lg:top-[7.125rem] lg:left-[22.6875rem]"
          />
          <FloatingCloudShape
            variant={2}
            scale={1.1}
            weight={1.1}
            initScale
            className="absolute top-[20rem] left-[0rem] lg:top-[24.875rem] lg:-left-[1rem]"
          />
          <FloatingCloudShape
            variant={2}
            scale={0.51}
            weight={0.51}
            initScale
            className="absolute top-[13rem] right-[1rem] lg:right-[11.3125rem] z-10 lg:top-[20.8125rem]"
          />

          <h4 className="title-5 text-white mb-20 relative z-10">Next stop</h4>

          <div className="mb-15 relative z-10 px-5">
            <SplitScale
              as="h2"
              mode="words"
              lines={[activeTrack.nextTitle]}
              style={{ color: activeTrack.nextTextColor }}
              className="title-1 text-center"
            />
          </div>

          <div className="relative z-10">
            <ScallopedButton
              variant={ctaVariant}
              isInThreshold="bottom"
              onClick={onExploreNextTrack}
              aria-label={activeTrack.nextCtaLabel}
            >
              {activeTrack.nextCtaLabel}
            </ScallopedButton>
          </div>
        </div>
      </div>

      {/* Exact Reference Framed White Footer Card with Peeking Character */}
      <footer className="w-full min-h-[40rem] h-[50.875rem] max-h-[calc(100vh-7rem)] lg:max-h-[calc(100vh-10rem)] p-5 lg:p-[3.125rem] pt-0 lg:pt-0 relative z-20">
        <FooterPeekCharacter activeTrackId={activeTrack.id} />

        <div className="z-10 relative bg-white h-full pt-[2.1875rem] max-lg:pb-5 lg:pt-[3.125rem] corners-small flex flex-col justify-between overflow-hidden">
          <div className="flex flex-col lg:flex-row justify-between px-5 lg:px-[3.125rem] gap-8">
            {/* Columns 1 & 2 Navigation Links */}
            <div className="flex gap-10 lg:gap-20">
              <ul className="flex flex-col gap-2">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTrack('languages');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-body link-hover text-black"
                  >
                    Languages
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTrack('igcse');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-body link-hover text-black"
                  >
                    IGCSE Subjects
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTrack('aoede');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-body link-hover text-black"
                  >
                    Aoede AI Buddy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('explore-tracks')}
                    className="text-body link-hover text-black"
                  >
                    Study Paths
                  </button>
                </li>
              </ul>

              <ul className="flex flex-col gap-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('about')}
                    className="text-body link-hover text-black"
                  >
                    Our Story
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('faq')}
                    className="text-body link-hover text-black"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('plans')}
                    className="text-body link-hover text-black"
                  >
                    Membership Plans
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contact')}
                    className="text-body link-hover text-black"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Right Action Cluster: 3 Salmon Round Icons + Blue Morphing CTA */}
            <ul className="flex items-center lg:items-start justify-start lg:justify-end gap-1.5">
              <li>
                <RoundIconButton
                  aria-label="Contact YadaLearn"
                  onClick={() => onOpenModal('contact')}
                  className="!bg-[#ffcccd]"
                >
                  <svg className="w-[1.4375rem] h-auto" width="24" height="20" viewBox="0 0 24 20" fill="none">
                    <path
                      d="M0.399902 3.04002C0.399902 2.42471 0.64433 1.83461 1.07941 1.39953C1.5145 0.964444 2.1046 0.720016 2.7199 0.720016H21.2799C21.8952 0.720016 22.4853 0.964444 22.9204 1.39953C23.3555 1.83461 23.5999 2.42471 23.5999 3.04002V16.96C23.5999 17.5753 23.3555 18.1654 22.9204 18.6005C22.4853 19.0356 21.8952 19.28 21.2799 19.28H2.7199C2.1046 19.28 1.5145 19.0356 1.07941 18.6005C0.64433 18.1654 0.399902 17.5753 0.399902 16.96V3.04002ZM4.48194 3.04002L11.9999 9.61838L19.5179 3.04002H4.48194ZM21.2799 4.58166L12.7643 12.0335C12.5528 12.2188 12.2811 12.321 11.9999 12.321C11.7187 12.321 11.447 12.2188 11.2355 12.0335L2.7199 4.58166V16.96H21.2799V4.58166Z"
                      fill="#2668FD"
                    />
                  </svg>
                </RoundIconButton>
              </li>
              <li>
                <RoundIconButton
                  aria-label="Study Paths"
                  onClick={() => onOpenModal('explore-tracks')}
                  className="!bg-[#ffcccd]"
                >
                  <svg className="w-[1.375rem] h-auto" width="22" height="21" viewBox="0 0 22 21" fill="none">
                    <path
                      d="M1.70637 4.08559C1.21635 3.63062 0.972656 3.06745 0.972656 2.39739C0.972656 1.72732 1.21765 1.13938 1.70637 0.683103C2.19639 0.228135 2.82717 0 3.6 0C4.37283 0 4.97885 0.228135 5.46757 0.683103C5.95759 1.13807 6.20128 1.71037 6.20128 2.39739C6.20128 3.0844 5.95629 3.63062 5.46757 4.08559C4.97754 4.54056 4.35588 4.76869 3.6 4.76869C2.84411 4.76869 2.19639 4.54056 1.70637 4.08559ZM5.78947 6.69547V20.6444H1.38317V6.69547H5.78947Z"
                      fill="#2668FD"
                    />
                    <path
                      d="M20.4577 8.07315C21.4182 9.11606 21.8978 10.5475 21.8978 12.3699V20.3977H17.7131V12.9357C17.7131 12.0167 17.4746 11.3023 16.9989 10.7938C16.5232 10.2854 15.882 10.0299 15.0792 10.0299C14.2764 10.0299 13.6352 10.2841 13.1595 10.7938C12.6838 11.3023 12.4453 12.0167 12.4453 12.9357V20.3977H8.23584V6.6561H12.4453V8.47858C12.8715 7.87109 13.4462 7.39136 14.1682 7.03807C14.8902 6.68479 15.7022 6.50879 16.6053 6.50879C18.2135 6.50879 19.4985 7.03024 20.4577 8.07185V8.07315Z"
                      fill="#2668FD"
                    />
                  </svg>
                </RoundIconButton>
              </li>
              <li>
                <ScallopedButton
                  variant="cta-blue"
                  className="max-lg:mr-1 lg:ml-2"
                  onClick={() => onOpenModal('get-started')}
                >
                  Get started
                </ScallopedButton>
              </li>
            </ul>
          </div>

          {/* Bottom Row: Giant Official Logo Left + Portal Links Right */}
          <div className="grid grid-cols-12 px-5 lg:px-[3.125rem] pb-0 lg:pb-[2.5rem] items-end gap-5">
            <div className="col-span-12 lg:col-span-9">
              <BrandMark size="footer" />
            </div>

            <div className="col-span-12 lg:col-span-3 flex flex-col items-start lg:items-end justify-end gap-1.5">
              <button
                type="button"
                onClick={() => onOpenModal('get-started')}
                className="text-small text-black underline cursor-pointer hover:text-[#2668fd]"
              >
                Student &amp; Teacher Login
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('faq')}
                className="text-small text-black underline cursor-pointer hover:text-[#2668fd]"
              >
                Parent QR Access Guide
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('plans')}
                className="text-small text-black underline cursor-pointer hover:text-[#2668fd]"
              >
                Membership &amp; Pricing
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('contact')}
                className="text-small text-black underline cursor-pointer hover:text-[#2668fd]"
              >
                Support &amp; Inquiries
              </button>
              <span className="text-small text-black opacity-60 mt-1">2026 © YadaLearn</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
