/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROGRAM_TRACKS, ProgramTrack } from './data/yadalearnData';
import { Header, ModalKind } from './components/Header';
import { HeroWheel } from './components/HeroWheel';
import { ProgramCardsSection } from './components/ProgramCardsSection';
import { KineticWordSection } from './components/KineticWordSection';
import { EditorialSplitSection } from './components/EditorialSplitSection';
import { GettingStartedSection } from './components/GettingStartedSection';
import { NextStopAndFooter } from './components/NextStopAndFooter';
import { InteractiveModals } from './components/InteractiveModals';
import { PageRoute } from './components/PageTransition';
import {
  CurtainPalette,
  CurtainTransition,
  CurtainTransitionHandle,
} from './components/CurtainTransition';
import { SitePreloader } from './components/SitePreloader';
import {
  CareersPage,
  ContactPage,
  FaqPage,
  GlobalHubsPage,
  OurStoryPage,
} from './components/SubPages';

function getCurtainPalette(route: PageRoute, track: ProgramTrack): CurtainPalette {
  switch (route) {
    case 'our-story':
      return { main: '#f3efe0', curtainBg: '#fd4401', curtainFan2: '#fdcb40', isHomeLike: false };
    case 'faq':
      return { main: '#023E21', curtainBg: '#037D43', curtainFan2: '#85C431', isHomeLike: false };
    case 'contact':
      return { main: '#cff2f1', curtainBg: '#2668fd', curtainFan2: '#cff2f1', isHomeLike: false };
    case 'global-hubs':
      return { main: '#f3efe0', curtainBg: '#2668fd', curtainFan2: '#fff2b7', isHomeLike: false };
    case 'careers':
      return { main: '#f3efe0', curtainBg: '#2668fd', curtainFan2: '#fdcb40', isHomeLike: false };
    case 'get-started':
      return { main: '#f3efe0', curtainBg: '#fd4401', curtainFan2: '#2668fd', isHomeLike: false };
    case 'home':
    default:
      return {
        main: '#f3efe0',
        curtainBg: track.curtainBg,
        curtainFan2: track.curtainFan2,
        isHomeLike: true,
      };
  }
}

export default function App() {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [logoColor, setLogoColor] = useState('#2668fd');
  const [isPageReady, setIsPageReady] = useState(false);
  const [isCurtainComplete, setIsCurtainComplete] = useState(false);

  const curtainRef = useRef<CurtainTransitionHandle>(null);
  const heroCardFlipRef = useRef<HTMLDivElement>(null);
  const heroCardVerticalRef = useRef<HTMLDivElement>(null);

  const activeTrack: ProgramTrack = PROGRAM_TRACKS[activeTrackIndex];

  useEffect(() => {
    if (!isPageReady) return;
    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', refresh);
    };
  }, [isPageReady]);

  const triggerCurtainTransition = useCallback(
    (palette: CurtainPalette, action: () => void) => {
      setIsCurtainComplete(false);
      const applySwap = () => {
        action();
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        requestAnimationFrame(() => ScrollTrigger.refresh());
      };

      if (curtainRef.current) {
        curtainRef.current.playTransition(palette, applySwap);
      } else {
        applySwap();
        setIsCurtainComplete(true);
      }
    },
    []
  );

  const handleNavigate = useCallback(
    (page: PageRoute) => {
      if (page === activePage) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const palette = getCurtainPalette(page, activeTrack);
      triggerCurtainTransition(palette, () => {
        setActivePage(page);
        setLogoColor(page === 'global-hubs' || page === 'careers' ? '#fdcb40' : '#2668fd');
      });
    },
    [activePage, activeTrack, triggerCurtainTransition]
  );

  const handleSelectTrackById = useCallback(
    (trackId: ProgramTrack['id']) => {
      const idx = PROGRAM_TRACKS.findIndex((t) => t.id === trackId);
      if (idx === -1) return;
      if (activePage !== 'home') {
        const nextTrack = PROGRAM_TRACKS[idx];
        const palette = getCurtainPalette('home', nextTrack);
        triggerCurtainTransition(palette, () => {
          setActiveTrackIndex(idx);
          setActivePage('home');
          setLogoColor('#2668fd');
        });
      } else {
        setActiveTrackIndex(idx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activePage, triggerCurtainTransition]
  );

  const handleExploreNextTrack = useCallback(() => {
    const nextIdx = (activeTrackIndex + 1) % PROGRAM_TRACKS.length;
    const nextTrack = PROGRAM_TRACKS[nextIdx];
    const palette = getCurtainPalette('home', nextTrack);
    triggerCurtainTransition(palette, () => {
      setActiveTrackIndex(nextIdx);
      setActivePage('home');
      setLogoColor('#2668fd');
    });
  }, [activeTrackIndex, triggerCurtainTransition]);

  const handleScrollToServices = () => {
    const el = document.getElementById('program-services');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + window.innerHeight * 1.05, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f3efe0] text-black">
      {isPageReady && (
        <>
          <Header
            activeTrack={activeTrack}
            activePage={activePage}
            logoColor={logoColor}
            onSelectTrack={handleSelectTrackById}
            onNavigate={handleNavigate}
            onOpenModal={setActiveModal}
          />

          {activePage === 'home' && (
            <>
              <main>
                <div className="relative w-full">
                  <HeroWheel
                    activeIndex={activeTrackIndex}
                    onChangeIndex={setActiveTrackIndex}
                    onScrollToServices={handleScrollToServices}
                    heroCardFlipRef={heroCardFlipRef}
                    heroCardVerticalRef={heroCardVerticalRef}
                    isCurtainComplete={isCurtainComplete}
                  />

                  <ProgramCardsSection
                    secondaryColor={activeTrack.secondaryColor}
                    onExploreTracks={() => handleNavigate('global-hubs')}
                    heroCardFlipRef={heroCardFlipRef}
                    heroCardVerticalRef={heroCardVerticalRef}
                  />
                </div>

                <KineticWordSection
                  activeTrackId={activeTrack.id}
                  secondaryColor={activeTrack.secondaryColor}
                  onAboutClick={() => handleNavigate('our-story')}
                />

                <EditorialSplitSection
                  activeTrackId={activeTrack.id}
                  onExploreTracks={() => handleNavigate('global-hubs')}
                />

                <GettingStartedSection
                  onGetStarted={() => handleNavigate('get-started')}
                />
              </main>

              <NextStopAndFooter
                activeTrack={activeTrack}
                onExploreNextTrack={handleExploreNextTrack}
                onSelectTrack={handleSelectTrackById}
                onNavigate={handleNavigate}
                onOpenModal={setActiveModal}
                onLogoColorChange={setLogoColor}
              />
            </>
          )}

          {activePage === 'our-story' && (
            <OurStoryPage
              onNavigate={handleNavigate}
              onSelectTrack={handleSelectTrackById}
              onOpenModal={setActiveModal}
            />
          )}

          {activePage === 'careers' && (
            <CareersPage
              onNavigate={handleNavigate}
              onSelectTrack={handleSelectTrackById}
              onOpenModal={setActiveModal}
            />
          )}

          {activePage === 'faq' && (
            <FaqPage
              onNavigate={handleNavigate}
              onSelectTrack={handleSelectTrackById}
              onOpenModal={setActiveModal}
            />
          )}

          {activePage === 'global-hubs' && (
            <GlobalHubsPage
              onNavigate={handleNavigate}
              onSelectTrack={handleSelectTrackById}
              onOpenModal={setActiveModal}
            />
          )}

          {(activePage === 'contact' || activePage === 'get-started') && (
            <ContactPage
              mode={activePage}
              onNavigate={handleNavigate}
              onSelectTrack={handleSelectTrackById}
              onOpenModal={setActiveModal}
            />
          )}
        </>
      )}

      <SitePreloader
        onPreparePage={() => setIsPageReady(true)}
        onComplete={() => {
          setIsPageReady(true);
          setIsCurtainComplete(true);
        }}
      />

      <CurtainTransition
        ref={curtainRef}
        initialPalette={getCurtainPalette(activePage, activeTrack)}
        onCurtain90Complete={() => {}}
        onCurtainComplete={() => setIsCurtainComplete(true)}
      />

      <InteractiveModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchModal={setActiveModal}
      />
    </div>
  );
}
