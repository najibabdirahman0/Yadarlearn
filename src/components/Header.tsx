import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { ScallopedButton, RoundIconButton, OrganicChevronIcon } from './ScallopedButton';
import { PROGRAM_TRACKS, GENERATED_IMAGES, ProgramTrack } from '../data/yadalearnData';

export type PageRoute = 'home' | 'our-story' | 'faq' | 'plans-tutors' | 'contact' | 'get-started';

interface HeaderProps {
  activeTrack: ProgramTrack;
  currentPage: PageRoute;
  logoColor?: string;
  onSelectTrack: (trackId: ProgramTrack['id']) => void;
  onNavigatePage: (page: PageRoute) => void;
  onOpenGetStarted: () => void;
}

const ABOUT_MENU_ITEMS: {
  label: string;
  page: PageRoute;
  trackId?: ProgramTrack['id'];
  preview: string;
}[] = [
  { label: 'Our Story', page: 'our-story', preview: GENERATED_IMAGES.storyNav },
  { label: 'Aoede Voice AI', page: 'home', trackId: 'aoede', preview: GENERATED_IMAGES.aoedeVoice },
  { label: 'FAQ', page: 'faq', preview: GENERATED_IMAGES.faqNav },
  { label: 'Plans & Tutors', page: 'plans-tutors', preview: GENERATED_IMAGES.languagesTrack },
  { label: 'Contact', page: 'contact', preview: GENERATED_IMAGES.contactNav },
];

export const Header: React.FC<HeaderProps> = ({
  activeTrack,
  currentPage,
  logoColor = '#2668fd',
  onSelectTrack,
  onNavigatePage,
  onOpenGetStarted,
}) => {
  const [openMenu, setOpenMenu] = useState<'programs' | 'about' | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const programsTrayRef = useRef<HTMLDivElement>(null);
  const aboutTrayRef = useRef<HTMLDivElement>(null);
  const progImagesRef = useRef<(HTMLDivElement | null)[]>([]);
  const aboutImagesRef = useRef<(HTMLDivElement | null)[]>([]);

  // Initial playful header drop-in matching reference
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.fromTo(
      el,
      { y: '-200%' },
      { y: '0%', duration: 0.9, ease: 'expo.out', delay: 0.1 }
    );
  }, []);

  // Outside click / Escape closes menus
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // Exact rotating white sub-nav tray animation (rotate 90 -> 0 from origin-bottom-right)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pTray = programsTrayRef.current;
    const aTray = aboutTrayRef.current;

    if (pTray) {
      gsap.killTweensOf(pTray);
      gsap.to(pTray, {
        rotate: openMenu === 'programs' ? 0 : 90,
        duration: prefersReduced ? 0.01 : openMenu === 'programs' ? 0.75 : 0.55,
        ease: 'expo.out',
      });
    }
    if (aTray) {
      gsap.killTweensOf(aTray);
      gsap.to(aTray, {
        rotate: openMenu === 'about' ? 0 : 90,
        duration: prefersReduced ? 0.01 : openMenu === 'about' ? 0.75 : 0.55,
        ease: 'expo.out',
      });
    }
  }, [openMenu]);

  // Scale-pop the preview thumbnail on menu item hover
  useEffect(() => {
    const refs = openMenu === 'programs' ? progImagesRef.current : aboutImagesRef.current;
    refs.forEach((node, idx) => {
      if (!node) return;
      gsap.killTweensOf(node);
      if (openMenu && idx === hoveredIndex) {
        gsap.to(node, { scale: 1, duration: 0.55, ease: 'elastic.out(1, 0.85)' });
      } else {
        gsap.to(node, { scale: 0, duration: 0.25, ease: 'power2.out' });
      }
    });
  }, [openMenu, hoveredIndex]);

  const toggleMenu = (menu: 'programs' | 'about') => {
    if (openMenu === menu) {
      setOpenMenu(null);
    } else {
      setHoveredIndex(0);
      setOpenMenu(menu);
    }
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-5 left-0 px-[1.25rem] lg:px-[3.125rem] z-100 flex w-full justify-between items-center pointer-events-none"
    >
      {/* Left: Unboxed Official YadaLearn Logo */}
      <a
        href="#top"
        aria-label="YadaLearn Home"
        className="mr-auto pointer-events-auto flex flex-col justify-center relative z-20 -mt-[0.15rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2668fd]"
        onClick={(e) => {
          e.preventDefault();
          setOpenMenu(null);
          setMobileMenuOpen(false);
          if (currentPage !== 'home') {
            onNavigatePage('home');
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
      >
        <BrandMark size="header" accentColor={logoColor} />
      </a>

      {/* Mobile Menu Trigger — visible exclusively on minimized/mobile viewports */}
      <button
        type="button"
        aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileMenuOpen}
        onClick={() => setMobileMenuOpen((prev) => !prev)}
        className="lg:!hidden pointer-events-auto btn-round bg-white shadow-md text-[#2668fd] relative z-20"
      >
        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Desktop Right Nav Group mirroring `.main-nav` */}
      <nav
        aria-label="Primary navigation"
        className="main-nav hidden lg:flex items-center relative pointer-events-auto"
      >
        {/* Exact Reference Rotating White Sub-Nav Trays */}
        <div
          aria-hidden={!openMenu}
          className={`sub-nav absolute top-0 left-0 z-0 ${
            openMenu ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Tray 1: Programs / Tracks */}
          <div
            ref={programsTrayRef}
            style={{ transform: 'rotate(90deg)' }}
            className="bg-white w-[79.4375rem] h-[49.3125rem] corners-big p-[3.125rem] flex flex-col justify-end items-start absolute origin-bottom-right left-[-24.375rem] top-[-23.375rem] shadow-2xl border border-black/5"
          >
            <div className="w-auto flex flex-col items-start relative">
              <div className="absolute w-56 h-[15.375rem] left-[calc(100%+2.375rem)] top-[50%] -translate-y-[50%] pointer-events-none">
                {PROGRAM_TRACKS.map((track, idx) => (
                  <div
                    key={track.id}
                    ref={(el) => {
                      progImagesRef.current[idx] = el;
                    }}
                    style={{ transform: 'scale(0)' }}
                    className="absolute top-0 left-0 w-56 h-[15.375rem] corners-medium overflow-hidden shadow-md will-change-transform"
                  >
                    <img
                      src={track.previewImage}
                      alt={track.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {PROGRAM_TRACKS.map((track, idx) => (
                <div key={track.id} className="my-1.5">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onClick={() => {
                      setOpenMenu(null);
                      onSelectTrack(track.id);
                      if (currentPage !== 'home') {
                        onNavigatePage('home');
                      } else {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="flex items-center height-nav-item group cursor-pointer text-left"
                  >
                    <span
                      className={`nav-item transition-colors ${
                        currentPage === 'home' && activeTrack.id === track.id
                          ? 'text-[#2668fd]'
                          : 'text-[#fd4401] group-hover:text-[#2668fd]'
                      }`}
                    >
                      {track.title}
                    </span>
                    <span className="ml-4 tag">{track.tag}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Tray 2: About & Resources */}
          <div
            ref={aboutTrayRef}
            style={{ transform: 'rotate(90deg)' }}
            className="bg-white w-[79.4375rem] h-[49.3125rem] corners-big p-[3.125rem] flex flex-col justify-end items-start absolute origin-bottom-right left-[-6.25rem] top-[-22.738125rem] shadow-2xl border border-black/5"
          >
            <div className="w-auto flex flex-col items-start relative">
              <div className="absolute w-56 h-[15.375rem] left-[calc(100%+2.375rem)] top-[50%] -translate-y-[50%] pointer-events-none">
                {ABOUT_MENU_ITEMS.map((item, idx) => (
                  <div
                    key={item.label}
                    ref={(el) => {
                      aboutImagesRef.current[idx] = el;
                    }}
                    style={{ transform: 'scale(0)' }}
                    className="absolute top-0 left-0 w-56 h-[15.375rem] corners-medium overflow-hidden shadow-md will-change-transform"
                  >
                    <img
                      src={item.preview}
                      alt={item.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {ABOUT_MENU_ITEMS.map((item, idx) => (
                <div key={item.label} className="my-1.5">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onClick={() => {
                      setOpenMenu(null);
                      if (item.trackId) {
                        onSelectTrack(item.trackId);
                      }
                      onNavigatePage(item.page);
                    }}
                    className="flex items-center height-nav-item group cursor-pointer text-left"
                  >
                    <span
                      className={`nav-item transition-colors ${
                        currentPage === item.page && !item.trackId
                          ? 'text-[#2668fd]'
                          : 'text-[#fd4401] group-hover:text-[#2668fd]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* White Pill Nav Links matching reference HTML exactly */}
        <ul className="flex rounded-[3.125rem] mr-1 relative z-10 transition-colors bg-white text-[#111111]">
          <li className="btn pr-[0.875rem] flex items-center">
            <button
              type="button"
              aria-expanded={openMenu === 'programs'}
              onClick={() => toggleMenu('programs')}
              className="flex items-center whitespace-nowrap cursor-pointer"
            >
              <span>Programs</span>
              <span
                className={`ml-2 transition-rotate-in-out ${
                  openMenu === 'programs' ? 'rotate-180' : ''
                }`}
              >
                <OrganicChevronIcon className="w-auto h-[0.5625rem]" fill="#2668FD" />
              </span>
            </button>
          </li>
          <li className="btn px-[0.875rem] flex items-center">
            <button
              type="button"
              aria-expanded={openMenu === 'about'}
              onClick={() => toggleMenu('about')}
              className="flex items-center whitespace-nowrap cursor-pointer"
            >
              <span>About</span>
              <span
                className={`ml-2 transition-rotate-in-out ${
                  openMenu === 'about' ? 'rotate-180' : ''
                }`}
              >
                <OrganicChevronIcon className="w-auto h-[0.5625rem]" fill="#2668FD" />
              </span>
            </button>
          </li>
          <li className="btn pl-[0.875rem]">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                onNavigatePage('plans-tutors');
              }}
              className={`whitespace-nowrap cursor-pointer transition-colors ${
                currentPage === 'plans-tutors' ? 'text-[#2668fd]' : ''
              }`}
            >
              Tutors
            </button>
          </li>
        </ul>

        {/* Morphing Primary CTA */}
        <ScallopedButton
          variant="cta-primary"
          scrollReveal={false}
          className="relative z-10 lg:ml-1 mr-1 lg:mr-2"
          onClick={() => {
            setOpenMenu(null);
            onOpenGetStarted();
          }}
          aria-label="Get started with YadaLearn"
        >
          Get started
        </ScallopedButton>

        {/* Exact White Round Contact Mail Button */}
        <div className="relative z-10">
          <RoundIconButton
            aria-label="Contact YadaLearn"
            onClick={() => {
              setOpenMenu(null);
              onNavigatePage('contact');
            }}
            className="bg-white"
          >
            <svg
              className="w-[1.4375rem] h-auto"
              width="24"
              height="20"
              viewBox="0 0 24 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M0.399902 3.04002C0.399902 2.42471 0.64433 1.83461 1.07941 1.39953C1.5145 0.964444 2.1046 0.720016 2.7199 0.720016H21.2799C21.8952 0.720016 22.4853 0.964444 22.9204 1.39953C23.3555 1.83461 23.5999 2.42471 23.5999 3.04002V16.96C23.5999 17.5753 23.3555 18.1654 22.9204 18.6005C22.4853 19.0356 21.8952 19.28 21.2799 19.28H2.7199C2.1046 19.28 1.5145 19.0356 1.07941 18.6005C0.64433 18.1654 0.399902 17.5753 0.399902 16.96V3.04002ZM4.48194 3.04002L11.9999 9.61838L19.5179 3.04002H4.48194ZM21.2799 4.58166L12.7643 12.0335C12.5528 12.2188 12.2811 12.321 11.9999 12.321C11.7187 12.321 11.447 12.2188 11.2355 12.0335L2.7199 4.58166V16.96H21.2799V4.58166Z"
                fill="#2668FD"
              />
            </svg>
          </RoundIconButton>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden pointer-events-auto fixed top-20 left-5 right-5 bg-white corners-big p-6 shadow-2xl border border-black/5 z-50">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-bold uppercase tracking-wider text-black/50">
              YadaLearn Tracks
            </p>
            {PROGRAM_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  onSelectTrack(track.id);
                  setMobileMenuOpen(false);
                  if (currentPage !== 'home') {
                    onNavigatePage('home');
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="flex items-center justify-between text-left py-1.5"
              >
                <span className="font-bold text-lg text-[#111111]">{track.title}</span>
                <span className="tag text-xs">{track.tag}</span>
              </button>
            ))}
            <hr className="border-black/10 my-1" />
            <div className="grid grid-cols-2 gap-2.5 text-sm font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigatePage('plans-tutors');
                }}
                className="py-2.5 px-3 rounded-xl bg-[#f3efe0] text-left"
              >
                Tutors &amp; Plans
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigatePage('our-story');
                }}
                className="py-2.5 px-3 rounded-xl bg-[#f3efe0] text-left"
              >
                Our Story
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigatePage('faq');
                }}
                className="py-2.5 px-3 rounded-xl bg-[#f3efe0] text-left"
              >
                FAQ
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigatePage('contact');
                }}
                className="py-2.5 px-3 rounded-xl bg-[#f3efe0] text-left"
              >
                Contact
              </button>
            </div>
            <ScallopedButton
              variant="cta-primary"
              scrollReveal={false}
              className="w-full mt-2"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenGetStarted();
              }}
            >
              Get started
            </ScallopedButton>
          </div>
        </div>
      )}
    </header>
  );
};
