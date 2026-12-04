import React, { useState } from 'react';
import {
  CAREER_BENEFITS,
  GENERATED_IMAGES,
  ProgramTrack,
  TESTIMONIALS,
} from '../data/yadalearnData';
import { LottieAnimation } from './LottieAnimation';
import { FloatingCloudShape, ScallopedButton } from './ScallopedButton';
import { SplitScale } from './SplitScale';
import { SiteFooterCard } from './SiteFooterCard';
import {
  CareersHeroHillsSvg,
  CareersHotAirBalloonSvg,
  OurStoryHeroFlowerSvg,
} from './SubPageVectors';
import { FaqScrollChat } from './FaqScrollChat';
import { InteractiveWorldGlobe, WorldLandmark } from './InteractiveWorldGlobe';
import { PageRoute } from './PageTransition';
import { ModalKind } from './Header';

interface SubPageBaseProps {
  onNavigate: (page: PageRoute) => void;
  onSelectTrack: (trackId: ProgramTrack['id']) => void;
  onOpenModal: (modal: ModalKind) => void;
}

/**
 * 1. OUR STORY PAGE — YadaLearn story experience:
 * Yellow hero -> Wide rounded photo + mission -> Angled illustration band ->
 * Circular portrait testimonial quote cards (orange double-quote & blob accents) ->
 * White Careers card -> Yellow framed footer.
 */
export const OurStoryPage: React.FC<SubPageBaseProps> = ({
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  return (
    <div className="w-full bg-[#f3efe0] text-black overflow-x-clip">
      {/* Section 1: Our Story Hero (Yellow Stage + Flower Garden SVG + Perched Girl-Flower Lottie) */}
      <section className="relative w-full pb-20 lg:pb-28 max-lg:overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[58rem] lg:h-[74rem] bg-[#fdcb40] overflow-hidden z-0">
          <FloatingCloudShape
            variant={1}
            scale={0.85}
            isStatic
            className="pointer-events-none absolute top-[34rem] lg:top-[32rem] right-[4rem] lg:-right-[4rem] z-10 opacity-95"
          />

          <div className="absolute top-[26rem] lg:top-[5.5rem] -right-[1.25rem] lg:right-16 w-[34rem] lg:w-[62rem] h-auto overflow-hidden">
            <div className="absolute top-[14.7%] left-[56.5%] w-[51%] z-10 pointer-events-none">
              <LottieAnimation
                path="/assets/lottie/0Our-Story/girl-flower.json"
                renderer="svg"
                loop
                autoplay
                className="w-full h-auto"
              />
            </div>
            <OurStoryHeroFlowerSvg />
          </div>
        </div>

        <FloatingCloudShape
          variant={1}
          scale={0.75}
          isStatic
          className="pointer-events-none absolute top-[2rem] left-[11rem] lg:left-[44rem] z-0 opacity-95"
        />

        <div className="grid-full relative z-20">
          <div className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-3 mb-4 lg:mb-8 mt-[7.5rem] lg:mt-[13.5rem]">
            <span className="tag">Our Story</span>
          </div>
          <div className="col-start-1 col-span-10 lg:col-start-2 lg:col-span-5">
            <SplitScale
              as="h1"
              mode="lines"
              lines={['Support', 'That Grows', 'With You']}
              className="title-1 text-[#fd4401]"
            />
          </div>
          <div className="text-body col-start-1 col-span-12 lg:col-start-9 lg:col-span-3 mt-[24rem] lg:mt-[42rem] bg-white/85 lg:bg-transparent backdrop-blur-xs lg:backdrop-blur-none p-5 lg:p-0 rounded-2xl">
            <p>
              Students and families told us traditional tutoring felt stiff, pricey, and disconnected. So we built YadaLearn to be warm, live, and genuinely personal. Real teachers lead 1-on-1 video sessions across 11 languages and 10 IGCSE subjects, Aoede helps with voice and text study anytime, and parents stay connected with a single QR scan.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Wide Rounded Photo + Centered Mission Statement */}
      <section className="w-full grid-full pb-24 lg:pb-36">
        <div className="col-span-12 lg:col-start-2 lg:col-span-10 mb-16 lg:mb-24">
          <div className="w-full aspect-[16/10] rounded-[1.5rem] lg:rounded-[2.1875rem] overflow-hidden shadow-lg bg-white">
            <img
              src={GENERATED_IMAGES.storyNav}
              alt="Students collaborating over laptops and notebooks"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="col-span-12 flex flex-col items-center text-center px-4">
          <h2 className="title-5 text-[#2668fd] mb-6">
            Real learning for real life with zero robotic energy.
          </h2>
          <SplitScale
            as="h3"
            mode="words"
            lines={[
              'At YadaLearn, we never treat studying like a boring checklist.',
              'We pair real teachers with live video rooms and Aoede voice study',
              'so every student feels confident speaking up.',
            ]}
            className="title-3 text-[#fd4401] max-w-[58rem]"
          />
        </div>
      </section>

      {/* Section 3: Panoramic Story Illustration Band (`2268x1713` WebP + Layered Lotties) */}
      <section className="relative w-full overflow-x-clip">
        <div
          style={{ clipPath: 'polygon(0% 10%, 0% 92%, 100% 98%, 100% 0%)' }}
          className="relative w-full overflow-hidden"
        >
          <svg className="w-full h-auto block" width="2268" height="1713" viewBox="0 0 2268 1713" fill="none">
            <image width="2268" height="1713" preserveAspectRatio="none" href="/assets/svg/photo/illu-story-bg.webp" />
            <path
              d="M1108.34 543.548C1106.42 296.269 1333.28 469.832 1657.23 415.083C2001.32 356.91 2022 -92 2022 -92L1365.73 -51.19C1258.52 213.596 760.536 2.55266 605.75 324.075C450.964 645.597 879.633 681.114 651.337 809.076C423.065 937.015 485.933 1071.01 485.933 1071.01L1061.98 1182.98C1061.98 1182.98 848.522 1070.05 1011.07 895.486C1173.63 720.918 1110.13 778.182 1108.31 543.524L1108.34 543.548Z"
              fill="#FFC800"
            />
          </svg>

          <LottieAnimation
            path="/assets/lottie/0Our-Story/helicopter.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[14.6%] left-[10.6%] w-[29%] h-auto z-10 pointer-events-none"
          />
          <LottieAnimation
            path="/assets/lottie/0Our-Story/butterfly.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[4.5%] left-[64.5%] w-[28%] h-auto z-10 pointer-events-none"
          />
          <LottieAnimation
            path="/assets/lottie/0Our-Story/butterfly-2.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[-5%] left-[38.5%] w-[28%] h-auto z-10 pointer-events-none"
          />
          <LottieAnimation
            path="/assets/lottie/0Our-Story/flowers-corner.json"
            renderer="svg"
            loop
            autoplay
            className="absolute bottom-[-1%] right-[-1%] w-[48%] h-auto z-10 pointer-events-none"
          />

          <svg className="absolute inset-0 w-full h-auto z-[12] pointer-events-none" width="2268" height="1713" viewBox="0 0 2268 1713" fill="none">
            <path d="M802.268 955.261L675.383 1156H999.024L872.139 955.261C855.91 929.593 818.568 929.593 802.339 955.261H802.268Z" fill="#503FD0" />
            <path d="M611.009 899.765L388.5 1258H901.707L680.809 899.765C664.579 874.097 627.238 874.097 611.009 899.765Z" fill="#2668FD" />
            <image width="2268" height="1713" preserveAspectRatio="none" href="/assets/svg/photo/illu-story.webp" />
          </svg>
        </div>
      </section>

      {/* Section 4: Circular Portrait Testimonial Quote Cards */}
      <section className="w-full py-20 lg:py-28 space-y-24 lg:space-y-32">
        {TESTIMONIALS.map((item, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div key={item.id} className="grid-full items-center">
              <div
                className={`col-span-12 lg:col-span-3 flex justify-center ${
                  reversed ? 'lg:col-start-9 lg:order-2' : 'lg:col-start-2'
                }`}
              >
                <div className="relative w-[17rem] h-[17rem] lg:w-[21rem] lg:h-[21rem]">
                  {item.accentStyle === 'quotes' ? (
                    <svg
                      aria-hidden="true"
                      width="127"
                      height="93"
                      viewBox="0 0 127 93"
                      fill="none"
                      className="absolute -top-2 -left-8 lg:top-[1rem] lg:-left-[3.8rem] w-[5.5rem] lg:w-[7.2rem] h-auto z-20 pointer-events-none"
                    >
                      <path
                        d="M27.8 92.6C12.4 92.6 0 80.2 0 64.8C0 42.3 15.8 18.6 38.6 0L49.4 13.8C36.8 24.4 29.8 36.2 28.4 47.4C41.2 48.2 51.4 58.6 51.4 71.2C51.4 83.2 41 92.6 27.8 92.6ZM98.4 92.6C83 92.6 70.6 80.2 70.6 64.8C70.6 42.3 86.4 18.6 109.2 0L120 13.8C107.4 24.4 100.4 36.2 99 47.4C111.8 48.2 122 58.6 122 71.2C122 83.2 111.6 92.6 98.4 92.6Z"
                        fill="#FD4401"
                      />
                    </svg>
                  ) : (
                    <svg
                      aria-hidden="true"
                      width="78"
                      height="92"
                      viewBox="0 0 78 92"
                      fill="none"
                      className="absolute top-3 -left-6 lg:top-[1.5rem] lg:-left-[2.2rem] w-[3.8rem] lg:w-[4.6rem] h-auto z-20 pointer-events-none"
                    >
                      <path
                        d="M44.5 2.4C60.2 -3.1 76.8 9.2 77.6 26.8C78.4 44.5 64.2 56.1 58.6 71.4C53 86.7 36.4 95.8 20.8 89.2C5.2 82.6 -4.6 64.1 2.4 47.2C9.4 30.3 28.8 7.9 44.5 2.4Z"
                        fill="#FD4401"
                      />
                    </svg>
                  )}

                  <div className="w-full h-full rounded-full overflow-hidden bg-[#2668fd] shadow-lg relative z-10">
                    <img
                      src={item.image}
                      alt={item.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div
                className={`col-span-12 lg:col-span-6 mt-8 lg:mt-0 ${
                  reversed ? 'lg:col-start-2 lg:order-1' : 'lg:col-start-6'
                }`}
              >
                <p className="title-3 text-[#2668fd] mb-8 leading-[100%]">{item.quote}</p>
                <span className="text-body font-bold text-black block">{item.author}</span>
                <span className="text-small text-black/65">{item.role}</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Section 5: Careers White Card */}
      <section className="px-5 lg:px-[3.125rem] pb-16 lg:pb-24 relative">
        <div className="grid grid-cols-12 gap-8 bg-white p-8 lg:py-24 lg:px-14 corners-small items-center relative z-10 shadow-sm">
          <div className="col-span-12 lg:col-start-2 lg:col-span-4 flex flex-col items-start">
            <span className="tag mb-5">Careers</span>
            <h4 className="title-4 text-black mb-5">
              Love teaching languages or IGCSEs without the admin chaos?
            </h4>
            <p className="text-body text-black/75 mb-8">
              Set your own schedule, teach in crisp live video rooms, and let Aoede Co-Pilot handle the boring lesson-prep grunt work.
            </p>
            <ScallopedButton
              variant="cta-blue"
              scrollReveal={false}
              onClick={() => onNavigate('careers')}
            >
              Explore Careers
            </ScallopedButton>
          </div>

          <div className="col-span-12 lg:col-start-7 lg:col-span-5">
            <div className="aspect-[4/3] corners-medium overflow-hidden shadow-md">
              <img
                src={GENERATED_IMAGES.igcseTrack}
                alt="YadaLearn educator teaching live online"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Yellow Framed Footer */}
      <SiteFooterCard
        bgColor="#fdcb40"
        onNavigate={onNavigate}
        onSelectTrack={onSelectTrack}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};

/**
 * 2. CAREERS PAGE — YadaLearn educator & team careers:
 * Blue hero with Lottie characters -> White Benefits card ->
 * Circular portrait quote -> Diagonal illustration band -> Come Build With Us -> Beige footer.
 */
export const CareersPage: React.FC<SubPageBaseProps> = ({
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  return (
    <div className="w-full bg-[#f3efe0] text-black overflow-x-clip">
      {/* Section 1: Careers Hero (Blue Stage + Hills SVG + Head & Person Lotties + Hot-Air Balloon SVG) */}
      <section className="relative top-0 left-0 w-full h-[64rem] lg:h-[88rem] bg-[#2668fd] overflow-hidden">
        <FloatingCloudShape
          variant={2}
          scale={0.75}
          isStatic
          className="pointer-events-none absolute top-[-3rem] left-[22rem] z-0 opacity-95"
        />
        <FloatingCloudShape
          variant={2}
          scale={0.75}
          isStatic
          className="pointer-events-none absolute top-[50rem] lg:top-[62rem] left-0 z-0 opacity-90"
        />

        {/* Exact Reference 1767x1243 Landscape Hills + Head & Person Lotties */}
        <div className="absolute bottom-[-6%] left-[-2rem] lg:bottom-[-32%] lg:left-[58%] lg:-translate-x-1/2 w-[30.1875rem] md:w-[42rem] lg:w-[104rem] h-auto pointer-events-none z-10">
          <div className="absolute top-[-15.3%] left-[8.3%] w-[55%] h-auto z-10">
            <LottieAnimation
              path="/assets/lottie/0Career/head.json"
              renderer="svg"
              loop
              autoplay
              className="w-full h-auto"
            />
          </div>
          <CareersHeroHillsSvg />
          <div className="absolute top-[12.2%] left-[3.6%] w-[37%] h-auto z-[14]">
            <LottieAnimation
              path="/assets/lottie/0Career/person.json"
              renderer="svg"
              loop
              autoplay
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Exact Reference Hot-Air Balloon Vector (`163x248`) */}
        <div className="absolute top-[38rem] left-[15rem] lg:top-[31rem] lg:left-[64rem] z-20 pointer-events-none">
          <CareersHotAirBalloonSvg />
        </div>

        <div className="grid-full relative z-20">
          <div className="col-start-1 lg:col-start-2 col-span-12 mb-6 lg:mb-8 mt-[8.5rem] lg:mt-[12.5rem]">
            <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-[#2cd1d0] text-black text-xs font-bold uppercase tracking-wider">
              Careers
            </span>
          </div>

          <div className="col-start-1 col-span-12 md:col-span-9 lg:col-start-2 lg:col-span-9 pr-4 lg:pr-12">
            <SplitScale
              as="h1"
              mode="lines"
              lines={['Join a Team That', 'Makes Learning', 'Click For Life']}
              className="title-1 text-[#ffa8e5] mb-8"
              style={{ fontSize: 'clamp(4rem, 9.2vw, 9.75rem)', lineHeight: '86%' }}
            />
            <p className="text-body text-white/95 max-w-[42ch] mb-8">
              We are building a warm, human-first platform where students master global languages and IGCSE subjects. Come teach, design, or build with us from anywhere.
            </p>
            <ScallopedButton
              variant="cta-yellow"
              scrollReveal={false}
              onClick={() => {
                document.getElementById('come-build-with-us')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Come build with us
            </ScallopedButton>
          </div>
        </div>
      </section>

      {/* Section 2: White Rounded Benefits Card */}
      <section className="px-5 lg:px-[3.125rem] -mt-12 relative z-20 mb-20 lg:mb-28">
        <div className="bg-white corners-small py-12 px-6 lg:py-24 lg:px-16 grid grid-cols-12 gap-10 shadow-sm">
          <div className="col-span-12 lg:col-start-2 lg:col-span-4">
            <span className="tag mb-5">Perks &amp; Benefits</span>
            <h2 className="title-4 text-black">
              Designed so you actually enjoy logging in every day.
            </h2>
          </div>

          <div className="col-span-12 lg:col-start-7 lg:col-span-5 space-y-7">
            {CAREER_BENEFITS.map((ben, idx) => (
              <div key={ben.id} className="flex items-start gap-5">
                <div className="btn-round !w-[3.25rem] !h-[3.25rem] !bg-[#ffcccd] shrink-0 text-[#2668fd] font-extrabold text-sm">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="title-5 text-black mb-1">{ben.title}</h3>
                  <p className="text-body text-black/75">{ben.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Educator Quote Block */}
      <section className="w-full py-12 lg:py-20">
        <div className="grid-full items-center">
          <div className="col-span-12 lg:col-start-2 lg:col-span-3 flex justify-center">
            <div className="relative w-[16rem] h-[16rem] lg:w-[20rem] lg:h-[20rem]">
              <svg
                aria-hidden="true"
                width="78"
                height="92"
                viewBox="0 0 78 92"
                fill="none"
                className="absolute top-3 -left-6 w-[3.8rem] lg:w-[4.6rem] h-auto z-20 pointer-events-none"
              >
                <path
                  d="M44.5 2.4C60.2 -3.1 76.8 9.2 77.6 26.8C78.4 44.5 64.2 56.1 58.6 71.4C53 86.7 36.4 95.8 20.8 89.2C5.2 82.6 -4.6 64.1 2.4 47.2C9.4 30.3 28.8 7.9 44.5 2.4Z"
                  fill="#FD4401"
                />
              </svg>
              <div className="w-full h-full rounded-full overflow-hidden bg-[#2668fd] shadow-lg relative z-10">
                <img
                  src={GENERATED_IMAGES.portraitTwo}
                  alt="Maya R."
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-start-6 lg:col-span-6 mt-8 lg:mt-0">
            <p className="title-3 text-[#2668fd] mb-8 leading-[100%]">
              “Zero busywork, super supportive crew, and students who actually look forward to class. Best teaching setup I’ve ever had.”
            </p>
            <span className="text-body font-bold text-black block">Maya R.</span>
            <span className="text-small text-black/65">Lead Language Educator</span>
          </div>
        </div>
      </section>

      {/* Panoramic Careers Illustration Band (`2268x1713` WebP + Saturn, Stars & Balloon Lotties) */}
      <section className="relative w-full overflow-x-clip py-4">
        <div
          style={{ clipPath: 'polygon(0% 10%, 0% 92%, 100% 98%, 100% 0%)' }}
          className="relative w-full overflow-hidden"
        >
          <svg className="w-full h-auto block" width="2268" height="1713" viewBox="0 0 2268 1713" fill="none">
            <image width="2268" height="1713" preserveAspectRatio="none" href="/assets/svg/photo/illu-careers-bg.webp" />
          </svg>

          <LottieAnimation
            path="/assets/lottie/0Career/saturn.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[1.4%] left-[23.3%] w-[22%] h-auto z-10 pointer-events-none"
          />
          <LottieAnimation
            path="/assets/lottie/0Career/stars.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[1.2%] left-[44.3%] w-[19%] h-auto z-10 pointer-events-none"
          />
          <LottieAnimation
            path="/assets/lottie/0Career/balloon.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[19%] left-[68%] w-[33%] h-auto z-10 pointer-events-none"
          />

          <svg className="absolute inset-0 w-full h-auto z-[12] pointer-events-none" width="2268" height="1713" viewBox="0 0 2268 1713" fill="none">
            <image width="2268" height="1713" preserveAspectRatio="none" href="/assets/svg/photo/illu-careers.webp" />
          </svg>
        </div>
      </section>

      {/* Section 4: Come Build With Us */}
      <section id="come-build-with-us" className="px-5 lg:px-[3.125rem] py-16 lg:py-24">
        <div>
          <h2 className="title-2 text-[#fd4401]">Come Build With Us</h2>
        </div>
      </section>

      <SiteFooterCard
        bgColor="#f3efe0"
        onNavigate={onNavigate}
        onSelectTrack={onSelectTrack}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};

/**
 * 3. FAQ PAGE — YadaLearn Frequently Asked Questions:
 * Scroll-triggered conversational Q&A experience with character avatars & forest/lime/yellow palette.
 */
export const FaqPage: React.FC<SubPageBaseProps> = ({
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  return (
    <div className="w-full min-h-screen bg-[#44678a] text-[#F4F4F2] overflow-x-clip">
      <FaqScrollChat onContactClick={() => onNavigate('contact')} />

      <SiteFooterCard
        bgColor="#44678a"
        onNavigate={onNavigate}
        onSelectTrack={onSelectTrack}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};

/**
 * 4. GLOBAL HUBS PAGE ("Tell us where you are") — Interactive 3D Rotating World Map:
 * Full-bleed #FD4401 red-orange canvas, interactive Three.js 3D rotating globe using
 * /assets/img/global-hubs-world.png with clickable landmarks + tilted burgundy pill name highlight,
 * and concise Gen-Z copy on the right.
 */
export const GlobalHubsPage: React.FC<SubPageBaseProps> = ({
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  const [selectedLandmark, setSelectedLandmark] = useState<WorldLandmark | null>(null);

  return (
    <div className="w-full min-h-screen bg-[#fd4401] text-white overflow-x-clip">
      <div className="grid-full pt-28 lg:pt-32 pb-16 lg:pb-24 items-center">
        {/* Left/Center: Interactive 3D Rotating World Globe Stage */}
        <div className="col-span-12 lg:col-span-7 order-2 lg:order-1 h-[30rem] sm:h-[38rem] lg:h-[54rem] -mx-4 lg:-ml-8 relative">
          <InteractiveWorldGlobe
            selectedId={selectedLandmark?.id ?? null}
            onSelectLandmark={setSelectedLandmark}
          />
        </div>

        {/* Right: Concise Gen-Z Intro + Single 'Launching Soon' Legend */}
        <div className="col-span-12 lg:col-start-8 lg:col-span-5 order-1 lg:order-2 flex items-start flex-col relative z-20">
          <h1 className="inline-flex items-center px-3.5 py-2 rounded-md bg-[#fdcb40] text-black text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
            Tell us where you are
          </h1>
          <p className="title-4 text-white mb-10">
            Here is the world map — spin the globe, tap a landmark, and claim your spot so we know where the squad is tuning in from.
          </p>

          <div className="flex flex-col gap-4 text-body text-white">
            <div className="flex items-center gap-3.5">
              <span className="w-[1.375rem] h-[1.375rem] rounded-[0.3125rem] bg-[#fdcb40] inline-block shrink-0" />
              <span>Launching Soon</span>
            </div>
          </div>

          {selectedLandmark && (
            <div className="mt-8 inline-flex flex-col gap-1.5 px-5 py-4 rounded-2xl bg-[#AE0C36] border-2 border-[#fdcb40] shadow-[0_14px_30px_rgba(0,0,0,0.28)] -rotate-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#fdcb40]">
                {selectedLandmark.regionTag}
              </span>
              <span className="text-lg sm:text-xl font-extrabold uppercase tracking-wide text-white">
                {selectedLandmark.name}
              </span>
              <span className="text-sm text-white/90">
                {selectedLandmark.vibeNote} — launching soon.
              </span>
            </div>
          )}
        </div>
      </div>

      <SiteFooterCard
        bgColor="#fd4401"
        onNavigate={onNavigate}
        onSelectTrack={onSelectTrack}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};

/**
 * 5. CONTACT & GET STARTED PAGE — YadaLearn Support & Onboarding:
 * Aqua-blue hero with layered Lottie animations + white 2-col form card + aqua footer.
 */
export const ContactPage: React.FC<SubPageBaseProps & { mode?: 'contact' | 'get-started' }> = ({
  mode = 'contact',
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(
    mode === 'get-started' ? 'Start Free Onboarding' : 'General Inquiry'
  );
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError('Drop your first and last name so we know who we’re chatting with.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('That email looks a little off. Mind double-checking it?');
      return;
    }
    if (!agreed) {
      setError('Quick checkbox at the bottom first!');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#cff2f1] text-black overflow-x-clip">
      {/* Aqua-Blue Hero with Layered Lottie Animations (exact lg:h-[35.5625rem]) */}
      <section className="relative w-full h-[22rem] lg:h-[35.5625rem] flex items-end justify-center overflow-hidden pt-24">
        <FloatingCloudShape
          variant={1}
          scale={0.65}
          isStatic
          className="absolute top-[7rem] left-[8%] z-10 opacity-95"
        />
        <FloatingCloudShape
          variant={2}
          scale={0.6}
          isStatic
          className="absolute top-[8.5rem] right-[10%] z-10 opacity-95"
        />

        {/* Contact Hero Lottie Scene */}
        <div className="relative w-full max-w-[68rem] mx-auto flex items-end justify-center z-10">
          <div className="w-[56%] lg:w-[50%]">
            <LottieAnimation
              path="/assets/lottie/0Contact/main.json"
              renderer="svg"
              loop
              autoplay
              className="w-full h-auto"
            />
          </div>
          <div className="w-[24%] lg:w-[20%] -ml-6">
            <LottieAnimation
              path="/assets/lottie/0Contact/plant.json"
              renderer="svg"
              loop
              autoplay
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* White Rounded 2-Column Contact Form Card */}
      <section className="px-5 lg:px-[3.125rem] mb-12 lg:mb-16">
        <div className="bg-white corners-small py-12 px-6 lg:py-24 lg:px-16 grid grid-cols-12 gap-10 shadow-sm">
          <div className="col-span-12 lg:col-start-2 lg:col-span-4 flex flex-col justify-start gap-6">
            <h1 className="title-4 text-black">
              {mode === 'get-started'
                ? 'Ready to jump in? Drop your details and we will get your account rolling with zero pressure and real people who care.'
                : 'Whether you need support, have a quick question, or just want to say hey, we are here with real people who care.'}
            </h1>
            <div className="space-y-3 text-body text-black/80">
              <p>
                <a href="mailto:hello@yadalearn.com" className="underline hover:text-[#2668fd]">
                  hello@yadalearn.com
                </a>
              </p>
              <p>Live across 11 Languages and 10 IGCSE Subjects</p>
              <div className="pt-4">
                <p className="font-bold text-black">Support Hours</p>
                <p className="text-small text-black/70">Monday to Saturday, 9am to 8pm</p>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-start-7 lg:col-span-5">
            {sent ? (
              <div className="bg-[#eef9f8] rounded-2xl p-8 lg:p-10 text-center">
                <h2 className="title-4 text-[#005c00] mb-3">You’re all set, {firstName}!</h2>
                <p className="text-body text-black/80 mb-8">
                  We got your note for <strong>{email}</strong>. Our crew will hit you back shortly.
                </p>
                <ScallopedButton
                  variant="cta-blue"
                  scrollReveal={false}
                  onClick={() => onNavigate('home')}
                >
                  Back to Home
                </ScallopedButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-x-5 gap-y-8">
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-small font-semibold block mb-2">First Name*</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Alex"
                    className="w-full px-4 py-3 rounded-lg h-[4.375rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-small font-semibold block mb-2">Last Name*</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Rivera"
                    className="w-full px-4 py-3 rounded-lg h-[4.375rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-small font-semibold block mb-2">Email Address*</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg h-[4.375rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-small font-semibold block mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-4 py-3 rounded-lg h-[4.375rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-small font-semibold block mb-2">Subject*</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg h-[4.375rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Start Free Onboarding">Start Free Onboarding</option>
                    <option value="Programs & Languages">Programs &amp; Languages</option>
                    <option value="Careers">Career Opportunities</option>
                    <option value="Feedback">Feedback</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="text-small font-semibold block mb-2">Message*</label>
                  <textarea
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you’re looking to learn or how we can help..."
                    className="w-full px-4 py-4 rounded-lg min-h-[14rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>
                <div className="col-span-2">
                  <label className="flex items-center gap-3 cursor-pointer text-small text-black/80">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="w-5 h-5 accent-[#2668fd]"
                    />
                    <span>I accept the terms and conditions.</span>
                  </label>
                </div>
                {error && (
                  <p className="col-span-2 text-small font-semibold text-[#fd4401]">{error}</p>
                )}
                <div className="col-span-2 pt-2">
                  <ScallopedButton type="submit" variant="cta-blue" scrollReveal={false}>
                    Submit
                  </ScallopedButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <SiteFooterCard
        bgColor="#cff2f1"
        onNavigate={onNavigate}
        onSelectTrack={onSelectTrack}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};
