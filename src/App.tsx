/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROGRAM_TRACKS, ProgramTrack } from './data/yadalearnData';
import { Header, PageRoute } from './components/Header';
import { HeroWheel } from './components/HeroWheel';
import { ProgramCardsSection } from './components/ProgramCardsSection';
import { KineticWordSection } from './components/KineticWordSection';
import { EditorialSplitSection } from './components/EditorialSplitSection';
import { GettingStartedSection } from './components/GettingStartedSection';
import { NextStopAndFooter } from './components/NextStopAndFooter';
import {
  CurtainPalette,
  CurtainTransition,
  CurtainTransitionHandle,
} from './components/CurtainTransition';
import { OurStoryPage } from './pages/OurStoryPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { PlansTutorsPage } from './pages/PlansTutorsPage';
import { GetStartedPage } from './pages/GetStartedPage';

gsap.registerPlugin(ScrollTrigger);

function getRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '');
  switch (clean) {
    case '/our-story':
      return 'our-story';
    case '/faq':
      return 'faq';
    case '/contact':
      return 'contact';
    case '/tutors':
    case '/plans':
      return 'plans-tutors';
    case '/get-started':
      return 'get-started';
    default:
      return 'home';
  }
}

function getPathFromRoute(route: PageRoute): string {
  switch (route) {
    case 'our-story':
      return '/our-story';
    case 'faq':
      return '/faq';
    case 'contact':
      return '/contact';
    case 'plans-tutors':
      return '/tutors';
    case 'get-started':
      return '/get-started';
    case 'home':
    default:
      return '/';
  }
}

function getCurtainPalette(route: PageRoute, track: ProgramTrack): CurtainPalette {
  switch (route) {
    case 'our-story':
      return { main: '#f3efe0', curtainBg: '#fd4401', curtainFan2: '#fdcb40', isHomeLike: false };
    case 'faq':
      return { main: '#a7eb98', curtainBg: '#005c00', curtainFan2: '#a7eb98', isHomeLike: false };
    case 'contact':
      return { main: '#cff2f1', curtainBg: '#2668fd', curtainFan2: '#cff2f1', isHomeLike: false };
    case 'plans-tutors':
      return { main: '#f3efe0', curtainBg: '#2668fd', curtainFan2: '#fff2b7', isHomeLike: false };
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
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? getRouteFromPath(window.location.pathname) : 'home'
  );
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [logoColor, setLogoColor] = useState('#2668fd');

  const [isCurtain90Complete, setIsCurtain90Complete] = useState(false);
  const [isCurtainComplete, setIsCurtainComplete] = useState(false);

  const curtainRef = useRef<CurtainTransitionHandle>(null);
  const heroCardStickyRef = useRef<HTMLDivElement>(null);
  const heroCardFlipRef = useRef<HTMLDivElement>(null);
  const heroCardVerticalRef = useRef<HTMLDivElement>(null);

  const activeTrack: ProgramTrack = PROGRAM_TRACKS[activeTrackIndex];

  useEffect(() => {
    const onPopState = () => {
      const next = getRouteFromPath(window.location.pathname);
      setCurrentPage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigatePage = useCallback(
    (nextPage: PageRoute, overrideTrackIdx?: number) => {
      const nextTrack = PROGRAM_TRACKS[overrideTrackIdx ?? activeTrackIndex];
      if (nextPage === currentPage && overrideTrackIdx === undefined) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const palette = getCurtainPalette(nextPage, nextTrack);
      setIsCurtain90Complete(false);
      setIsCurtainComplete(false);

      const applySwap = () => {
        if (overrideTrackIdx !== undefined) {
          setActiveTrackIndex(overrideTrackIdx);
        }
        setCurrentPage(nextPage);
        setLogoColor(nextPage === 'faq' ? '#005c00' : '#2668fd');
        const nextUrl = getPathFromRoute(nextPage);
        if (window.location.pathname !== nextUrl) {
          window.history.pushState({}, '', nextUrl);
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      };

      if (curtainRef.current) {
        curtainRef.current.playTransition(palette, applySwap);
      } else {
        applySwap();
        setIsCurtain90Complete(true);
        setIsCurtainComplete(true);
      }
    },
    [activeTrackIndex, currentPage]
  );

  const handleTriggerCustomTransition = useCallback(
    (palette: CurtainPalette, onMidpoint: () => void) => {
      setIsCurtain90Complete(false);
      setIsCurtainComplete(false);
      if (curtainRef.current) {
        curtainRef.current.playTransition(palette, () => {
          onMidpoint();
          requestAnimationFrame(() => ScrollTrigger.refresh());
        });
      } else {
        onMidpoint();
        setIsCurtain90Complete(true);
        setIsCurtainComplete(true);
      }
    },
    []
  );

  const handleOpenGetStarted = useCallback(() => {
    navigatePage('get-started');
  }, [navigatePage]);

  const handleSelectTrackById = useCallback(
    (trackId: ProgramTrack['id']) => {
      const idx = PROGRAM_TRACKS.findIndex((t) => t.id === trackId);
      if (idx === -1) return;
      if (currentPage !== 'home') {
        navigatePage('home', idx);
      } else {
        setActiveTrackIndex(idx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPage, navigatePage]
  );

  const handleExploreNextTrack = useCallback(() => {
    const nextIdx = (activeTrackIndex + 1) % PROGRAM_TRACKS.length;
    navigatePage('home', nextIdx);
  }, [activeTrackIndex, navigatePage]);

  const handleScrollToServices = () => {
    const el = document.getElementById('program-services');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + window.innerHeight * 0.9, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f3efe0] text-black">
      <CurtainTransition
        ref={curtainRef}
        initialPalette={getCurtainPalette(currentPage, activeTrack)}
        onCurtain90Complete={() => setIsCurtain90Complete(true)}
        onCurtainComplete={() => setIsCurtainComplete(true)}
      />

      <Header
        activeTrack={activeTrack}
        currentPage={currentPage}
        logoColor={logoColor}
        onSelectTrack={handleSelectTrackById}
        onNavigatePage={(page) => navigatePage(page)}
        onOpenGetStarted={handleOpenGetStarted}
      />

      {currentPage === 'home' && (
        <>
          <main>
            <div className="relative w-full">
              <HeroWheel
                activeIndex={activeTrackIndex}
                onChangeIndex={setActiveTrackIndex}
                onScrollToServices={handleScrollToServices}
                heroCardFlipRef={heroCardFlipRef}
                heroCardVerticalRef={heroCardVerticalRef}
                heroCardStickyRef={heroCardStickyRef}
                isCurtainComplete={isCurtainComplete}
              />

              <ProgramCardsSection
                secondaryColor={activeTrack.secondaryColor}
                onExploreTutors={() => navigatePage('plans-tutors')}
                heroCardFlipRef={heroCardFlipRef}
                heroCardVerticalRef={heroCardVerticalRef}
                heroCardStickyRef={heroCardStickyRef}
              />
            </div>

            <KineticWordSection
              activeTrackId={activeTrack.id}
              secondaryColor={activeTrack.secondaryColor}
              isCurtainReady={isCurtain90Complete}
              onAboutClick={() => navigatePage('our-story')}
            />

            <EditorialSplitSection
              activeTrackId={activeTrack.id}
              isCurtainReady={isCurtain90Complete}
              onExploreTutors={() => navigatePage('plans-tutors')}
            />

            <GettingStartedSection onGetStarted={handleOpenGetStarted} />
          </main>

          <NextStopAndFooter
            activeTrack={activeTrack}
            onExploreNextTrack={handleExploreNextTrack}
            onSelectTrack={handleSelectTrackById}
            onNavigatePage={(page) => navigatePage(page)}
            onOpenGetStarted={handleOpenGetStarted}
            onLogoColorChange={setLogoColor}
          />
        </>
      )}

      {currentPage === 'our-story' && (
        <OurStoryPage
          isCurtainReady={isCurtain90Complete}
          onSelectTrack={handleSelectTrackById}
          onNavigatePage={(page) => navigatePage(page)}
          onOpenGetStarted={handleOpenGetStarted}
          onLogoColorChange={setLogoColor}
        />
      )}

      {currentPage === 'faq' && (
        <FaqPage
          isCurtainReady={isCurtain90Complete}
          onSelectTrack={handleSelectTrackById}
          onNavigatePage={(page) => navigatePage(page)}
          onOpenGetStarted={handleOpenGetStarted}
          onLogoColorChange={setLogoColor}
        />
      )}

      {currentPage === 'contact' && (
        <ContactPage
          isCurtainReady={isCurtain90Complete}
          onSelectTrack={handleSelectTrackById}
          onNavigatePage={(page) => navigatePage(page)}
          onOpenGetStarted={handleOpenGetStarted}
          onLogoColorChange={setLogoColor}
        />
      )}

      {currentPage === 'plans-tutors' && (
        <PlansTutorsPage
          isCurtainReady={isCurtain90Complete}
          onSelectTrack={handleSelectTrackById}
          onNavigatePage={(page) => navigatePage(page)}
          onOpenGetStarted={handleOpenGetStarted}
          onLogoColorChange={setLogoColor}
        />
      )}

      {currentPage === 'get-started' && (
        <GetStartedPage
          isCurtainReady={isCurtain90Complete}
          onSelectTrack={handleSelectTrackById}
          onNavigatePage={(page) => navigatePage(page)}
          onOpenGetStarted={handleOpenGetStarted}
          onTriggerStoreTransition={handleTriggerCustomTransition}
          onLogoColorChange={setLogoColor}
        />
      )}
    </div>
  );
}
