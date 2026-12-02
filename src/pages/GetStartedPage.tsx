import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProgramTrack } from '../data/yadalearnData';
import { FloatingCloudShape, ScallopedButton } from '../components/ScallopedButton';
import { SplitScale } from '../components/SplitScale';
import { FramedFooterCard } from '../components/NextStopAndFooter';
import { PageRoute } from '../components/Header';
import { CurtainPalette } from '../components/CurtainTransition';

gsap.registerPlugin(ScrollTrigger);

interface GetStartedPageProps {
  isCurtainReady: boolean;
  onSelectTrack: (trackId: ProgramTrack['id']) => void;
  onNavigatePage: (page: PageRoute) => void;
  onOpenGetStarted: () => void;
  onTriggerStoreTransition: (palette: CurtainPalette, onMidpoint: () => void) => void;
  onLogoColorChange?: (color: string) => void;
}

type StoreChoice = 'apple' | 'google' | null;

const AppleAppStoreIcon: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
    <rect width="64" height="64" rx="18" fill="#111111" />
    <path
      d="M41.3 33.6C41.25 28.45 45.5 25.95 45.7 25.8C43.3 22.3 39.55 21.8 38.25 21.75C35.1 21.45 32.05 23.65 30.45 23.65C28.85 23.65 26.4 21.8 23.75 21.85C20.35 21.9 17.2 23.85 15.45 26.9C11.85 33.15 14.55 42.35 18 47.4C19.7 49.9 21.75 52.65 24.4 52.55C26.95 52.45 27.95 50.9 31.05 50.9C34.15 50.9 35.05 52.55 37.75 52.5C40.5 52.45 42.25 50.0 43.9 47.5C45.9 44.6 46.7 41.75 46.75 41.6C46.7 41.55 41.35 39.5 41.3 33.6ZM36.25 18.4C37.65 16.7 38.6 14.35 38.35 12C36.3 12.1 33.8 13.35 32.35 15.05C31.05 16.55 29.9 18.95 30.2 21.25C32.5 21.45 34.85 20.1 36.25 18.4Z"
      fill="#FFFFFF"
    />
  </svg>
);

const GooglePlayStoreIcon: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
    <rect width="64" height="64" rx="18" fill="#FFFFFF" />
    <path
      d="M17.2 13.6C16.65 14.2 16.3 15.1 16.3 16.3V47.7C16.3 48.9 16.65 49.8 17.2 50.4L17.4 50.6L35 33V32.6V32.2L17.4 14.6L17.2 13.6Z"
      fill="#2668FD"
    />
    <path
      d="M40.9 38.9L35 33V32.6V32.2L40.9 26.3L41.1 26.4L48.1 30.4C50.1 31.5 50.1 33.4 48.1 34.5L41.1 38.5L40.9 38.9Z"
      fill="#FDCB40"
    />
    <path
      d="M41.1 38.5L35 32.4L17.2 50.2C17.85 50.9 18.95 51.0 20.2 50.3L41.1 38.5Z"
      fill="#FD4401"
    />
    <path
      d="M41.1 26.4L20.2 14.5C18.95 13.8 17.85 13.9 17.2 14.6L35 32.4L41.1 26.4Z"
      fill="#00B351"
    />
  </svg>
);

export const GetStartedPage: React.FC<GetStartedPageProps> = ({
  isCurtainReady,
  onSelectTrack,
  onNavigatePage,
  onOpenGetStarted,
  onTriggerStoreTransition,
  onLogoColorChange,
}) => {
  const [selectedStore, setSelectedStore] = useState<StoreChoice>(null);
  const footerWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onLogoColorChange?.('#2668fd');
    const ctx = gsap.context(() => {
      if (stageRef.current && isCurtainReady) {
        gsap.fromTo(
          stageRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' }
        );
      }
      if (footerWrapRef.current && onLogoColorChange) {
        ScrollTrigger.create({
          trigger: footerWrapRef.current,
          start: 'top top+=5%',
          end: 'bottom-=5% top',
          onEnter: () => onLogoColorChange('#fdcb40'),
          onLeaveBack: () => onLogoColorChange('#2668fd'),
        });
      }
    });
    return () => ctx.revert();
  }, [isCurtainReady, onLogoColorChange, selectedStore]);

  const handleStoreSelect = (store: Exclude<StoreChoice, null>) => {
    const palette: CurtainPalette =
      store === 'apple'
        ? { main: '#f3efe0', curtainBg: '#111111', curtainFan2: '#fdcb40', isHomeLike: false }
        : { main: '#f3efe0', curtainBg: '#00b351', curtainFan2: '#2668fd', isHomeLike: false };

    onTriggerStoreTransition(palette, () => {
      setSelectedStore(store);
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  const storeMessage =
    selectedStore === 'apple'
      ? 'Thanks for being with us. This platform will be on the Apple App Store soon.'
      : selectedStore === 'google'
        ? 'Thanks for being with us. This platform will be on the Google Play Store soon.'
        : '';

  return (
    <main className="bg-[#f3efe0] w-full overflow-hidden">
      <div className="grid-full pt-28 lg:pt-32 pb-16 lg:pb-28 relative overflow-hidden">
        <FloatingCloudShape
          variant={1}
          scale={0.85}
          weight={0}
          isStatic
          initScale
          className="absolute top-[5.5rem] right-[1rem] lg:right-[8rem] z-0 pointer-events-none"
        />
        <FloatingCloudShape
          variant={2}
          scale={0.85}
          weight={0}
          isStatic
          initScale
          className="hidden lg:block absolute top-[20rem] left-[-2rem] z-0 pointer-events-none"
        />

        <div ref={stageRef} className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-10 relative z-20">
          {!selectedStore ? (
            <>
              <span className="tag mb-5">Get Started On YadaLearn</span>
              <SplitScale
                as="h1"
                mode="lines"
                ready={isCurtainReady}
                lines={['Pick Your', 'Platform']}
                className="title-1 text-[#2668fd] mb-6"
              />
              <p className="text-body text-black/80 max-w-[38rem] mb-12">
                Choose your preferred mobile store below to preview upcoming YadaLearn app access,
                or continue exploring live classes right here on our web platform.
              </p>

              {/* Two Prominent Store Selector Cards (Apple App Store & Google Play Store) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                <button
                  type="button"
                  onClick={() => handleStoreSelect('apple')}
                  className="group bg-white hover:bg-[#111111] transition-colors duration-300 corners-big p-8 lg:p-12 text-left flex flex-col justify-between min-h-[20rem] shadow-sm border-2 border-black/5 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-4">
                    <AppleAppStoreIcon className="w-20 h-20 shadow-md rounded-[1.25rem] transition-transform duration-300 group-hover:scale-105" />
                    <span className="tag group-hover:bg-[#fdcb40] group-hover:text-black transition-colors">
                      iOS Device
                    </span>
                  </div>

                  <div className="mt-8">
                    <h2 className="title-3 text-black group-hover:text-white transition-colors mb-3">
                      Apple App Store
                    </h2>
                    <p className="text-body text-black/75 group-hover:text-white/85 transition-colors mb-6">
                      Tap to preview YadaLearn access for iPhone and iPad devices.
                    </p>
                    <span className="inline-flex items-center gap-2 font-bold text-[#2668fd] group-hover:text-[#fdcb40] transition-colors">
                      Select Apple Store
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleStoreSelect('google')}
                  className="group bg-[#fdcb40] hover:bg-[#2668fd] transition-colors duration-300 corners-big p-8 lg:p-12 text-left flex flex-col justify-between min-h-[20rem] shadow-sm border-2 border-black/5 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-4">
                    <GooglePlayStoreIcon className="w-20 h-20 shadow-md rounded-[1.25rem] transition-transform duration-300 group-hover:scale-105" />
                    <span className="tag-inverse group-hover:bg-[#a7eb98] group-hover:text-[#005c00] transition-colors">
                      Android Device
                    </span>
                  </div>

                  <div className="mt-8">
                    <h2 className="title-3 text-black group-hover:text-white transition-colors mb-3">
                      Google Play Store
                    </h2>
                    <p className="text-body text-black/80 group-hover:text-white/90 transition-colors mb-6">
                      Tap to preview YadaLearn access for Android phones and tablets.
                    </p>
                    <span className="inline-flex items-center gap-2 font-bold text-[#fd4401] group-hover:text-[#fff2b7] transition-colors">
                      Select Google Play
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              </div>
            </>
          ) : (
            <div className="bg-white corners-big p-8 sm:p-12 lg:p-16 shadow-lg border-2 border-[#2668fd]/10">
              <div className="flex flex-wrap items-center gap-5 mb-8">
                {selectedStore === 'apple' ? (
                  <AppleAppStoreIcon className="w-20 h-20 shadow-md rounded-[1.25rem]" />
                ) : (
                  <GooglePlayStoreIcon className="w-20 h-20 shadow-md rounded-[1.25rem] border border-black/10" />
                )}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#a7eb98] text-[#005c00] font-bold text-sm uppercase">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {selectedStore === 'apple' ? 'Apple App Store' : 'Google Play Store'}
                  </span>
                </div>
              </div>

              <h1 className="title-2 text-[#2668fd] mb-6 leading-tight max-w-4xl">
                {storeMessage}
              </h1>

              <p className="text-body text-black/80 max-w-[40rem] mb-10">
                While our mobile releases prepare for launch, the complete YadaLearn web platform
                is open right now for live video lessons, Aoede voice practice, and family progress
                tracking.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <ScallopedButton
                  variant="cta-blue"
                  ready={isCurtainReady}
                  scrollReveal={false}
                  onClick={() => onNavigatePage('plans-tutors')}
                >
                  Explore Tutors
                </ScallopedButton>
                <ScallopedButton
                  variant="cta-yellow"
                  ready={isCurtainReady}
                  scrollReveal={false}
                  onClick={() => onNavigatePage('home')}
                >
                  Explore Programs
                </ScallopedButton>
                <button
                  type="button"
                  onClick={() =>
                    handleStoreSelect(selectedStore === 'apple' ? 'google' : 'apple')
                  }
                  className="text-body font-semibold underline text-black hover:text-[#2668fd] ml-1 cursor-pointer"
                >
                  {selectedStore === 'apple'
                    ? 'Switch to Google Play Store'
                    : 'Switch to Apple App Store'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Signature Blue Cloud Bridge + Framed Footer Card */}
      <div ref={footerWrapRef} className="bg-[#2668fd] w-full relative z-20 pt-10">
        <div className="h-[12rem] lg:h-[22rem] relative overflow-hidden">
          <FloatingCloudShape
            variant={2}
            scale={1.0}
            weight={1.0}
            initScale
            className="absolute top-6 -left-[1rem]"
          />
          <FloatingCloudShape
            variant={2}
            scale={0.78}
            weight={0.78}
            initScale
            className="max-lg:hidden absolute top-36 right-20"
          />
        </div>
        <FramedFooterCard
          peekTrackId="languages"
          onSelectTrack={onSelectTrack}
          onNavigatePage={onNavigatePage}
          onOpenGetStarted={onOpenGetStarted}
        />
      </div>
    </main>
  );
};
