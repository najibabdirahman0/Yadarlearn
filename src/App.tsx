/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useRef, useState } from 'react';
import { PROGRAM_TRACKS, ProgramTrack } from './data/yadalearnData';
import { Header, ModalKind } from './components/Header';
import { HeroWheel } from './components/HeroWheel';
import { ProgramCardsSection } from './components/ProgramCardsSection';
import { KineticWordSection } from './components/KineticWordSection';
import { EditorialSplitSection } from './components/EditorialSplitSection';
import { GettingStartedSection } from './components/GettingStartedSection';
import { NextStopAndFooter } from './components/NextStopAndFooter';
import { InteractiveModals } from './components/InteractiveModals';

export default function App() {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [logoColor, setLogoColor] = useState('#2668fd');
  const heroCardFlipRef = useRef<HTMLDivElement>(null);
  const heroCardVerticalRef = useRef<HTMLDivElement>(null);

  const activeTrack: ProgramTrack = PROGRAM_TRACKS[activeTrackIndex];

  const handleSelectTrackById = (trackId: ProgramTrack['id']) => {
    const idx = PROGRAM_TRACKS.findIndex((t) => t.id === trackId);
    if (idx !== -1) {
      setActiveTrackIndex(idx);
    }
  };

  const handleExploreNextTrack = () => {
    setActiveTrackIndex((prev) => (prev + 1) % PROGRAM_TRACKS.length);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToServices = () => {
    const el = document.getElementById('program-services');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + window.innerHeight * 0.9, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f3efe0] text-black">
      <Header
        activeTrack={activeTrack}
        logoColor={logoColor}
        onSelectTrack={handleSelectTrackById}
        onOpenModal={setActiveModal}
      />

      <main>
        <div className="relative w-full">
          <HeroWheel
            activeIndex={activeTrackIndex}
            onChangeIndex={setActiveTrackIndex}
            onScrollToServices={handleScrollToServices}
            heroCardFlipRef={heroCardFlipRef}
            heroCardVerticalRef={heroCardVerticalRef}
          />

          <ProgramCardsSection
            secondaryColor={activeTrack.secondaryColor}
            onExploreTracks={() => setActiveModal('explore-tracks')}
            heroCardFlipRef={heroCardFlipRef}
            heroCardVerticalRef={heroCardVerticalRef}
          />
        </div>

        <KineticWordSection
          activeTrackId={activeTrack.id}
          secondaryColor={activeTrack.secondaryColor}
          onAboutClick={() => setActiveModal('about')}
        />

        <EditorialSplitSection
          activeTrackId={activeTrack.id}
          onExploreTracks={() => setActiveModal('explore-tracks')}
        />

        <GettingStartedSection
          onGetStarted={() => setActiveModal('get-started')}
        />
      </main>

      <NextStopAndFooter
        activeTrack={activeTrack}
        onExploreNextTrack={handleExploreNextTrack}
        onSelectTrack={handleSelectTrackById}
        onOpenModal={setActiveModal}
        onLogoColorChange={setLogoColor}
      />

      <InteractiveModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchModal={setActiveModal}
      />
    </div>
  );
}
