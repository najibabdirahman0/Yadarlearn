import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GENERATED_IMAGES, ProgramTrack, STORY_CHAPTERS, TESTIMONIALS } from '../data/yadalearnData';
import { LottieAnimation } from '../components/LottieAnimation';
import { FloatingCloudShape, ScallopedButton } from '../components/ScallopedButton';
import { SplitScale } from '../components/SplitScale';
import { FramedFooterCard } from '../components/NextStopAndFooter';
import { PageRoute } from '../components/Header';

gsap.registerPlugin(ScrollTrigger);

interface SubpageCommonProps {
  isCurtainReady: boolean;
  onSelectTrack: (trackId: ProgramTrack['id']) => void;
  onNavigatePage: (page: PageRoute) => void;
  onOpenGetStarted: () => void;
  onLogoColorChange?: (color: string) => void;
}

export const OurStoryPage: React.FC<SubpageCommonProps> = ({
  isCurtainReady,
  onSelectTrack,
  onNavigatePage,
  onOpenGetStarted,
  onLogoColorChange,
}) => {
  const yellowHeroRef = useRef<HTMLDivElement>(null);
  const heroArtRef = useRef<HTMLDivElement>(null);
  const footerWrapRef = useRef<HTMLDivElement>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  useEffect(() => {
    onLogoColorChange?.('#2668fd');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (yellowHeroRef.current) {
        gsap.fromTo(
          yellowHeroRef.current,
          { clipPath: 'polygon(0% 0%, 0% 75%, 100% 60%, 100% 0%)' },
          {
            clipPath: 'polygon(0% 0%, 0% 60%, 100% 70%, 100% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: yellowHeroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (heroArtRef.current && isCurtainReady) {
        gsap.fromTo(
          heroArtRef.current,
          { y: '35%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 1, ease: 'power4.out' }
        );
      }

      if (footerWrapRef.current && onLogoColorChange) {
        ScrollTrigger.create({
          trigger: footerWrapRef.current,
          start: 'top top+=5%',
          end: 'bottom-=5% top',
          onEnter: () => onLogoColorChange('#2668fd'),
          onLeaveBack: () => onLogoColorChange('#2668fd'),
        });
      }
    });

    return () => ctx.revert();
  }, [isCurtainReady, onLogoColorChange]);

  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <main className="bg-[#f3efe0] w-full overflow-hidden relative">
      {/* Top Diagonal Yellow Clip-Path Hero Backdrop + Unclipped Foreground Content */}
      <section className="relative w-full overflow-hidden">
        <div
          ref={yellowHeroRef}
          aria-hidden="true"
          style={{ clipPath: 'polygon(0% 0%, 0% 78%, 100% 62%, 100% 0%)' }}
          className="absolute top-0 left-0 w-full h-[54rem] lg:h-[68rem] bg-[#fdcb40] overflow-hidden z-0 pointer-events-none"
        />

        <FloatingCloudShape
          variant={2}
          scale={0.85}
          weight={0.85}
          initScale
          className="absolute top-[22rem] lg:top-[28rem] right-10 lg:-right-10 z-10 pointer-events-none"
        />

        {/* Reference Flower + Girl Lottie Illustration anchored clearly on the right */}
        <div
          ref={heroArtRef}
          className="hidden md:block absolute top-[18rem] lg:top-[6rem] -right-[3rem] lg:right-10 w-[26rem] lg:w-[50rem] z-10 pointer-events-none"
        >
          <div className="relative w-full">
            <div className="absolute top-[13%] left-[52%] w-[48%] z-10 lottie-clean">
              <LottieAnimation
                path="/assets/lottie/0OurStory_girl_flower.json"
                renderer="svg"
                loop
                autoplay
                className="w-full h-auto"
              />
            </div>

            <svg
              aria-hidden="true"
              className="w-full h-auto relative z-0"
              width="1054"
              height="1030"
              viewBox="0 0 1054 1030"
              fill="none"
            >
              <defs>
                <pattern id="yada-story-flower" width="180" height="108" patternUnits="userSpaceOnUse">
                  <rect width="180" height="108" fill="#F780D4" />
                  <circle cx="90" cy="54" r="24" fill="#A864FD" />
                  <circle cx="0" cy="0" r="24" fill="#A864FD" />
                  <circle cx="180" cy="0" r="24" fill="#A864FD" />
                  <circle cx="0" cy="108" r="24" fill="#A864FD" />
                  <circle cx="180" cy="108" r="24" fill="#A864FD" />
                </pattern>
              </defs>
              <path
                d="M549.748 773.933C522.437 740.4 478.774 721.603 432.897 728.38C410.379 731.708 390.198 740.821 373.466 753.9C355.267 707.641 307.15 678.237 255.854 685.802C204.572 693.38 166.993 735.443 162.959 784.988C143.158 777.301 121.198 774.422 98.6937 777.736C52.8032 784.513 16.4331 815.139 0 855.137C12.3859 926.169 49.4487 986.688 100.758 1028.89C112.125 1030.37 123.859 1030.45 135.77 1028.68C200.022 1019.19 245.777 963.043 243.943 899.671C257.85 903.352 272.694 904.357 287.824 902.116C302.953 899.875 316.874 894.632 329.124 887.081C345.679 948.28 405.721 988.807 469.973 979.314C481.87 977.561 493.088 974.098 503.545 969.385C540.459 914.163 558.44 845.508 549.762 773.933H549.748Z"
                fill="#FFEC70"
              />
              <rect x="722" y="387" width="15" height="376" fill="#61D4D1" />
              <circle cx="729" cy="268" r="128" fill="url(#yada-story-flower)" />
              <circle cx="729" cy="268" r="46" fill="#FDCB40" />
              <rect x="567" y="623" width="15" height="146" fill="#61D4D1" />
              <circle cx="574" cy="577" r="61" fill="#F780D4" />
              <circle cx="574" cy="577" r="22" fill="#F5CD5C" />
            </svg>
          </div>
        </div>

        {/* Unclipped Hero Grid Copy Left-Aligned Clear of the Flower Illustration */}
        <div className="grid-full relative z-20 pt-[7.5rem] lg:pt-[10.5rem] pb-12 lg:pb-20">
          <div className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-6">
            <span className="tag mb-5 lg:mb-7">Our Story</span>
            <SplitScale
              as="h1"
              mode="lines"
              ready={isCurtainReady}
              lines={['Built For', 'Real', 'Growth']}
              className="title-1 text-[#fd4401]"
            />
            <p className="text-body text-[#111111] mt-8 lg:mt-10 max-w-[34rem] bg-[#fff2b7]/90 lg:bg-[#f3efe0]/85 backdrop-blur-xs p-5 lg:p-6 corners-small shadow-sm">
              We started YadaLearn because traditional tutoring felt rigid, costly, and
              disconnected from how students actually learn today. Now learners meet certified
              tutors in live one on one video classrooms across eleven global languages and ten
              IGCSE subjects, practice speaking every day with Aoede voice guidance, and share clear
              progress updates with parents through one quick QR scan.
            </p>
          </div>
        </div>
      </section>

      {/* Center Wide Editorial Photo + Manifesto + Three Story Chapters */}
      <div className="w-full grid-full pt-10 lg:pt-6">
        <div className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-10">
          <div className="w-full aspect-[1200/620] corners-big overflow-hidden shadow-lg">
            <img
              src={GENERATED_IMAGES.descLanguages}
              alt="Student practicing live speech and global lessons on YadaLearn"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="col-start-1 col-span-12 flex flex-col items-center my-14 lg:my-20 px-4">
          <h2 className="title-5 text-[#2668fd] mb-6 text-center">
            Every Lesson a Treasure
          </h2>
          <SplitScale
            as="h3"
            mode="lines"
            ready={isCurtainReady}
            lines={[
              'Real tutors when you want',
              'live energy and Aoede voice',
              'practice whenever homework hits.',
            ]}
            className="title-3 text-center text-[#fd4401] max-w-4xl"
          />
        </div>

        {/* Informative Story Chapters Sourced from YadaLearn */}
        <div className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-10 grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16 lg:mb-24">
          {STORY_CHAPTERS.map((chapter) => (
            <article
              key={chapter.id}
              style={{ backgroundColor: chapter.bgColor, color: chapter.textColor }}
              className="corners-big p-7 lg:p-9 flex flex-col justify-between shadow-sm"
            >
              <div>
                <span
                  className="inline-block text-xs font-extrabold uppercase tracking-wider mb-4 px-3 py-1 rounded-md bg-black/5"
                  style={{ color: chapter.accentColor }}
                >
                  {chapter.tag}
                </span>
                <h4
                  className="title-4 mb-4"
                  style={{ color: chapter.accentColor }}
                >
                  {chapter.title}
                </h4>
                <p className="text-body-small opacity-90">{chapter.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Exact Reference Blue Testimonials Band */}
      <section aria-label="Student and Family Testimonials" className="w-full px-5 lg:px-[3.125rem] mb-12 lg:mb-16">
        <div className="bg-[#2668fd] corners-big p-8 lg:p-20 grid grid-cols-12 gap-8 items-center text-white relative overflow-hidden">
          <div className="col-span-12 lg:col-span-7 flex flex-col items-start gap-6">
            <span className="tag-inverse">{currentTestimonial.tag}</span>
            <p className="title-4 text-white leading-snug">
              “{currentTestimonial.quote}”
            </p>
            <div>
              <p className="text-body font-bold text-[#fdcb40]">{currentTestimonial.author}</p>
              <p className="text-small text-white/80">{currentTestimonial.role}</p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="btn-round bg-white text-[#2668fd] hover:scale-105 transition-transform"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="btn-round bg-white text-[#2668fd] hover:scale-105 transition-transform"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="text-small font-semibold text-white/80 ml-2 tabular-nums">
                {testimonialIdx + 1} of {TESTIMONIALS.length}
              </span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <div className="aspect-[4/3] corners-medium overflow-hidden shadow-xl rotate-2">
              <img
                src={GENERATED_IMAGES.descIgcse}
                alt="Live one on one IGCSE and language mentorship session"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reference White Educators CTA Card (`corners-small`) */}
      <div className="w-full px-5 lg:px-[3.125rem] pb-10 lg:pb-16">
        <div className="grid grid-cols-12 gap-8 bg-white py-10 lg:py-24 px-6 lg:px-16 corners-small items-center">
          <div className="col-span-12 lg:col-span-5 flex flex-col items-start gap-6">
            <span className="tag-transparent">Certified Tutors and Memberships</span>
            <h4 className="title-4 text-black">
              Ready to meet an educator who matches how you learn?
            </h4>
            <p className="text-body text-black/75">
              Browse verified language coaches and IGCSE STEM specialists or choose a monthly or
              annual web plan built for consistent live study.
            </p>
            <ScallopedButton
              variant="cta-blue"
              ready={isCurtainReady}
              onClick={() => onNavigatePage('plans-tutors')}
            >
              Browse Tutors
            </ScallopedButton>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="aspect-[677/420] corners-medium overflow-hidden">
              <img
                src={GENERATED_IMAGES.storyNav}
                alt="YadaLearn educators teaching live classes"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Reference Yellow Footer Cloud Bridge */}
      <div ref={footerWrapRef} className="bg-[#fdcb40] w-full relative z-20 pt-10">
        <div className="h-[14rem] lg:h-[26rem] relative overflow-hidden">
          <FloatingCloudShape
            variant={2}
            scale={1.08}
            weight={1.08}
            initScale
            className="absolute top-[2rem] left-[2rem] lg:top-12 lg:left-[37rem]"
          />
          <FloatingCloudShape
            variant={2}
            scale={0.75}
            weight={0.75}
            initScale
            className="max-lg:hidden absolute top-[14rem] right-12"
          />
        </div>
        <FramedFooterCard
          peekTrackId="aoede"
          onSelectTrack={onSelectTrack}
          onNavigatePage={onNavigatePage}
          onOpenGetStarted={onOpenGetStarted}
        />
      </div>
    </main>
  );
};
