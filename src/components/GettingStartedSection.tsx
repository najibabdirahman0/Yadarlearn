import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GETTING_STARTED_STEPS } from '../data/yadalearnData';
import { ScallopedButton } from './ScallopedButton';

gsap.registerPlugin(ScrollTrigger);

interface GettingStartedSectionProps {
  onGetStarted: () => void;
}

/**
 * Exact 3 `#FDCB40` yellow 109x109 character-face step icons extracted from the reference HTML.
 */
const StepFaceSvg: React.FC<{ index: number }> = ({ index }) => {
  if (index === 0) {
    return (
      <svg
        aria-hidden="true"
        className="program-step-icon w-[5.3125rem] h-[5.3125rem] lg:w-[6.8125rem] max-lg:shrink-0 lg:h-[6.8125rem] mr-[0.9375rem] lg:mr-10 will-change-transform"
        width="109"
        height="109"
        viewBox="0 0 109 109"
        fill="none"
      >
        <circle cx="54.5" cy="54.5" r="54.5" fill="#FDCB40" />
        <path
          d="M22.9239 77.5445C16.6356 69.1291 14.2974 59.4185 15.8913 48.4003C17.4852 37.3821 22.4906 28.7241 30.8964 22.4344C39.3118 16.1461 49.0224 13.8078 60.0406 15.4017C71.0588 16.9957 79.7182 21.9914 85.9969 30.4055C92.2852 38.8209 94.6235 48.5315 93.0282 59.5593C91.4329 70.5871 86.4303 79.2259 78.0245 85.5156C69.609 91.8039 59.8971 94.1518 48.8789 92.5579C37.8607 90.9639 29.2026 85.9586 22.9239 77.5445Z"
          fill="#FD4401"
        />
        <path
          d="M51.4472 62.3758C48.7266 64.4089 45.5805 65.1719 42.0104 64.6555C38.4403 64.139 35.6491 62.517 33.6064 59.7949"
          stroke="#301F0F"
          strokeWidth="1.94461"
          strokeMiterlimit="10"
        />
        <path
          d="M27.9135 30.6254C29.6952 27.7356 32.3332 25.864 35.8416 25.0342C39.3499 24.2043 42.5514 24.6709 45.4411 26.4526"
          stroke="#301F0F"
          strokeWidth="1.94461"
          strokeMiterlimit="10"
        />
        <path
          d="M36.7911 44.507C39.7141 44.9299 42.4264 42.9031 42.8493 39.9801C43.2721 37.0571 41.2454 34.3448 38.3224 33.9219C35.3994 33.499 32.687 35.5258 32.2641 38.4488C31.8413 41.3718 33.8681 44.0842 36.7911 44.507Z"
          fill="#301F0F"
        />
        <path
          d="M55.4493 47.2072C58.3723 47.6301 61.0846 45.6033 61.5075 42.6803C61.9303 39.7573 59.9036 37.0449 56.9806 36.6221C54.0576 36.1992 51.3452 38.226 50.9223 41.149C50.4995 44.072 52.5263 46.7844 55.4493 47.2072Z"
          fill="#301F0F"
        />
        <path
          d="M52.5972 30.7998L64.4622 32.5162"
          stroke="#301F0F"
          strokeWidth="1.94461"
          strokeMiterlimit="10"
        />
        <path
          d="M38.3223 33.9219C41.2476 34.3451 43.2724 37.0547 42.8492 39.9801C42.426 42.9054 39.7163 44.9302 36.791 44.507"
          fill="#CFF2F1"
        />
        <path
          d="M56.981 36.6211C59.9063 37.0443 61.9311 39.754 61.5079 42.6793C61.0847 45.6047 58.375 47.6294 55.4497 47.2062"
          fill="#CFF2F1"
        />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg
        aria-hidden="true"
        className="program-step-icon w-[5.3125rem] h-[5.3125rem] lg:w-[6.8125rem] max-lg:shrink-0 lg:h-[6.8125rem] mr-[0.9375rem] lg:mr-10 will-change-transform"
        width="109"
        height="109"
        viewBox="0 0 109 109"
        fill="none"
      >
        <circle cx="54.5" cy="54.5" r="54.5" fill="#FDCB40" />
        <path
          d="M16.9008 34.0165C25.1896 34.0165 31.9091 27.2971 31.9091 19.0082C31.9091 10.7194 25.1896 4 16.9008 4C8.612 4 1.89258 10.7194 1.89258 19.0082C1.89258 27.2971 8.612 34.0165 16.9008 34.0165Z"
          fill="#FD4401"
        />
        <path
          d="M27.2904 81.3457C19.9543 74.0096 16.2959 64.8491 16.2959 53.8546C16.2959 42.8601 19.9639 33.69 27.2904 26.3539C34.6265 19.0178 43.787 15.3594 54.7815 15.3594C65.776 15.3594 74.9461 19.0178 82.2726 26.3539C89.6087 33.69 93.2671 42.8505 93.2671 53.8546C93.2671 64.8587 89.5991 74.0096 82.2726 81.3457C74.9365 88.6818 65.776 92.3498 54.7815 92.3498C43.787 92.3498 34.6169 88.6818 27.2904 81.3457Z"
          fill="#2668FD"
        />
        <path
          d="M76.3191 71.8682C74.0146 74.1727 71.1339 75.325 67.6771 75.325C64.2203 75.325 61.3397 74.1727 59.0352 71.8682"
          stroke="#301F0F"
          strokeWidth="1.92044"
          strokeMiterlimit="10"
        />
        <path
          d="M66.2844 48.0068C63.9799 50.3114 61.0993 51.4636 57.6425 51.4636C54.1857 51.4636 51.305 50.3114 49.0005 48.0068"
          stroke="#301F0F"
          strokeWidth="1.92044"
          strokeMiterlimit="10"
        />
        <path
          d="M88.802 48.0068C86.4975 50.3114 83.6168 51.4636 80.16 51.4636C76.7033 51.4636 73.8226 50.3114 71.5181 48.0068"
          stroke="#301F0F"
          strokeWidth="1.92044"
          strokeMiterlimit="10"
        />
        <path
          d="M26.9349 26.2484C19.5989 33.5845 15.9404 42.745 15.9404 53.7491C15.9404 54.4501 15.9596 55.1414 15.9884 55.8328C16.3341 55.8328 16.6798 55.852 17.0351 55.852C28.0296 55.852 37.1997 52.184 44.5262 44.8479C51.8623 37.5118 55.5207 28.3513 55.5207 17.3568C55.5207 16.6558 55.5015 15.9645 55.4727 15.2731C55.127 15.2731 54.7813 15.2539 54.426 15.2539C43.4315 15.2539 34.2614 18.9123 26.9349 26.2484Z"
          fill="#FD4401"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="program-step-icon w-[5.3125rem] h-[5.3125rem] lg:w-[6.8125rem] max-lg:shrink-0 lg:h-[6.8125rem] mr-[0.9375rem] lg:mr-10 will-change-transform"
      width="109"
      height="109"
      viewBox="0 0 109 109"
      fill="none"
    >
      <circle cx="54.5" cy="54.5" r="54.5" fill="#FDCB40" />
      <path
        d="M82.3406 82.3501C89.7304 74.9603 93.4155 65.7328 93.4155 54.6578C93.4155 43.5828 89.7207 34.3456 82.3406 26.9558C74.9508 19.5661 65.7233 15.8809 54.6483 15.8809C43.5733 15.8809 34.3361 19.5661 26.956 26.9558C19.5663 34.3456 15.881 43.5731 15.881 54.6578C15.881 65.7424 19.5759 74.9603 26.956 82.3501C34.3458 89.7398 43.5733 93.4347 54.6483 93.4347C65.7233 93.4347 74.9605 89.7398 82.3406 82.3501Z"
        fill="#FD4401"
      />
      <path
        d="M51.7172 64.9873C55.151 68.421 59.4359 70.1331 64.5913 70.1331C69.7467 70.1331 74.0316 68.4114 77.4653 64.9873"
        stroke="#301F0F"
        strokeWidth="1.93449"
        strokeMiterlimit="10"
      />
      <path
        d="M58.1283 48.3403C56.2056 50.263 53.0884 50.263 51.1657 48.3403C49.243 46.4177 49.243 43.3004 51.1657 41.3778C53.0884 39.4551 56.2056 39.4551 58.1283 41.3778C60.0509 43.3004 60.0509 46.4177 58.1283 48.3403Z"
        fill="#ffffff"
      />
      <path
        d="M79.1006 46.9768C77.5627 45.4388 75.6379 44.665 73.3262 44.665C71.0144 44.665 69.0896 45.4388 67.5517 46.9768"
        stroke="#301F0F"
        strokeWidth="1.93449"
        strokeMiterlimit="10"
      />
      <path
        d="M54.6473 49.7831C57.3694 49.7831 59.5717 47.5808 59.5649 44.8655C59.558 42.1502 57.3626 39.9411 54.6473 39.9479"
        fill="#301F0F"
      />
      <path
        d="M18.6759 39.3291L85.4159 19.0169C90.2908 17.5273 92.825 12.1591 90.8518 7.4486C88.5014 1.84824 81.2568 0.378021 76.9042 4.60489L68.5278 13.2811C68.5278 13.2811 52.3748 1.64511 37.1696 6.83923C18.8113 13.107 18.6856 39.3194 18.6856 39.3194L18.6759 39.3291Z"
        fill="#2668FD"
      />
    </svg>
  );
};

export const GettingStartedSection: React.FC<GettingStartedSectionProps> = ({
  onGetStarted,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [stepsIn, setStepsIn] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStepsIn(true);
      return;
    }

    const ctx = gsap.context(() => {
      const icons = el.querySelectorAll('.program-step-icon');
      const descs = el.querySelectorAll('.program-step-desc');

      gsap.set(icons, { scale: 0, transformOrigin: 'center center' });
      gsap.set(descs, { opacity: 0, y: 10 });

      gsap.fromTo(
        icons,
        { scale: 0 },
        {
          scale: 1,
          ease: 'elastic.out(1.2, 0.8)',
          duration: 1.2,
          stagger: 0.1,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom top',
            toggleActions: 'play reverse play reverse',
            onEnter: () => setStepsIn(true),
            onEnterBack: () => setStepsIn(true),
            onLeave: () => setStepsIn(false),
            onLeaveBack: () => setStepsIn(false),
          },
        }
      );

      gsap.to(icons, {
        rotation: 5,
        duration: 2.2,
        stagger: 0.35,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });

      gsap.fromTo(
        descs,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          delay: 0.4,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom top',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-label="How to get started with YadaLearn"
      className="relative z-20 bg-[#f3efe0] px-5 lg:px-[3.125rem] pt-[1.875rem] pb-[3.125rem]"
    >
      <div
        ref={cardRef}
        className="bg-white w-full lg:grid lg:grid-cols-2 max-lg:p-5 py-[1.5625rem] max-lg:pb-[2.0625rem] lg:py-[7.8125rem] rounded-[0.625rem]"
      >
        <div className="flex justify-center">
          <div className="flex flex-col items-start justify-start max-lg:mb-[4.6875rem]">
            <h2 className="lg:w-[24.8125rem] title-4 text-black mb-[1.875rem] lg:mb-10">
              Starting something new can feel like a lot, so we made hopping on YadaLearn super chill, quick, and zero pressure.
            </h2>
            <ScallopedButton
              variant="cta-blue"
              controlledIn={stepsIn}
              inDelay={0.5}
              onClick={onGetStarted}
            >
              Get started
            </ScallopedButton>
          </div>
        </div>

        <div className="flex items-center justify-start">
          <div className="flex flex-col items-start">
            {GETTING_STARTED_STEPS.map((step, idx) => (
              <div
                key={step.id}
                className="program-step flex justify-start items-center mb-[5.0625rem] last:mb-0"
              >
                <StepFaceSvg index={idx} />
                <div className="program-step-desc max-w-[26.625rem]">
                  <h3 className="title-5 mb-2 max-lg:w-[85%]">{step.title}</h3>
                  <p className="text-body">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
