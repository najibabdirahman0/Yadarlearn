import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProgramTrack } from '../data/yadalearnData';
import { FloatingCloudShape } from '../components/ScallopedButton';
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

interface ChatExchange {
  id: string;
  sender: 'student' | 'mentor';
  label: string;
  text: string;
  start: number;
  end: number;
}

const CONVERSATION_SCRIPT: ChatExchange[] = [
  {
    id: 'msg-1',
    sender: 'student',
    label: 'Maya from Grade 11',
    text: 'How do live tutors and Aoede voice practice work together on YadaLearn?',
    start: 0.0,
    end: 0.22,
  },
  {
    id: 'msg-2',
    sender: 'mentor',
    label: 'Aoede Study Hub',
    text: 'You book live one on one video classes across eleven languages and ten IGCSE subjects, then practice speaking with Aoede whenever homework comes up.',
    start: 0.24,
    end: 0.48,
  },
  {
    id: 'msg-3',
    sender: 'student',
    label: 'Maya from Grade 11',
    text: 'Wait, so parents can follow completed lessons without interrupting study time?',
    start: 0.50,
    end: 0.70,
  },
  {
    id: 'msg-4',
    sender: 'mentor',
    label: 'Aoede Study Hub',
    text: 'Exactly. One quick QR scan syncs completed class counts, total study hours, and verified tutor ratings automatically.',
    start: 0.72,
    end: 0.98,
  },
];

/**
 * Flat-geometric Left Character (Student texting on tablet) matching
 * YadaLearn's vector character style.
 */
const StudentVectorCharacter: React.FC<{ isTyping: boolean }> = ({ isTyping }) => (
  <svg
    viewBox="0 0 260 280"
    fill="none"
    aria-hidden="true"
    className="w-[10rem] sm:w-[13rem] lg:w-[16.5rem] h-auto shrink-0 select-none"
  >
    <circle cx="148" cy="52" r="24" fill="#2668FD" />
    <circle cx="122" cy="48" r="28" fill="#2668FD" />
    <path d="M52 252C52 190 86 150 130 150C174 150 208 190 208 252H52Z" fill="#FDCB40" />
    <circle cx="96" cy="212" r="11" fill="#FD4401" />
    <circle cx="164" cy="216" r="11" fill="#FD4401" />
    <circle cx="130" cy="236" r="11" fill="#FD4401" />
    <path d="M72 252C72 198 96 164 130 164C164 164 188 198 188 252H72Z" fill="#FD4401" />
    <circle cx="130" cy="96" r="46" fill="#FD4401" />
    <path
      d="M86 86C94 58 124 48 154 58C166 62 174 72 175 84C158 72 114 70 86 86Z"
      fill="#2668FD"
    />
    <circle cx="116" cy="98" r="4.5" fill="#111111" />
    <circle cx="148" cy="98" r="4.5" fill="#111111" />
    <path
      d="M122 112C125 120 140 120 144 112"
      stroke="#111111"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <path
      d="M74 198C52 204 52 232 76 236L114 238"
      stroke="#2668FD"
      strokeWidth="26"
      strokeLinecap="round"
    />
    <path
      d="M186 198C208 204 206 232 182 236L146 238"
      stroke="#2668FD"
      strokeWidth="26"
      strokeLinecap="round"
    />
    <g className={isTyping ? 'origin-center animate-[bounce_0.9s_ease-in-out_infinite]' : ''}>
      <rect x="92" y="182" width="76" height="92" rx="14" fill="#00CFC6" />
      <rect x="100" y="192" width="60" height="72" rx="8" fill="#FFFFFF" />
      <rect x="108" y="204" width="38" height="9" rx="4.5" fill="#2668FD" />
      <rect x="118" y="220" width="34" height="9" rx="4.5" fill="#FDCB40" />
      {isTyping && (
        <g>
          <circle cx="116" cy="244" r="3.5" fill="#FD4401" />
          <circle cx="129" cy="244" r="3.5" fill="#FD4401" />
          <circle cx="142" cy="244" r="3.5" fill="#FD4401" />
        </g>
      )}
    </g>
  </svg>
);

/**
 * Flat-geometric Right Character (Mentor / Aoede Tutor with headphones & notepad)
 */
const MentorVectorCharacter: React.FC<{ isTyping: boolean }> = ({ isTyping }) => (
  <svg
    viewBox="0 0 260 280"
    fill="none"
    aria-hidden="true"
    className="w-[10rem] sm:w-[13rem] lg:w-[16.5rem] h-auto shrink-0 select-none"
  >
    <path d="M52 252C52 184 88 148 130 148C172 148 208 184 208 252H52Z" fill="#2668FD" />
    <circle cx="102" cy="204" r="14" fill="#00CFC6" />
    <circle cx="158" cy="222" r="10" fill="#F780D4" />
    <path d="M78 98C78 58 182 58 182 98" stroke="#00CFC6" strokeWidth="12" strokeLinecap="round" />
    <circle cx="130" cy="100" r="45" fill="#FDCB40" />
    <rect x="70" y="84" width="22" height="36" rx="11" fill="#F780D4" />
    <rect x="168" y="84" width="22" height="36" rx="11" fill="#F780D4" />
    <circle cx="112" cy="100" r="4.5" fill="#111111" />
    <circle cx="144" cy="100" r="4.5" fill="#111111" />
    <path
      d="M118 114C122 122 136 122 140 114"
      stroke="#111111"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <g
      className={isTyping ? 'animate-[bounce_0.85s_ease-in-out_infinite]' : ''}
      style={{ transformOrigin: '190px 210px' }}
    >
      <path
        d="M192 204C216 184 222 152 206 134"
        stroke="#FD4401"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <circle cx="204" cy="132" r="14" fill="#F780D4" />
    </g>
    <path
      d="M76 202C52 208 54 234 78 236L114 236"
      stroke="#FD4401"
      strokeWidth="24"
      strokeLinecap="round"
    />
    <rect x="92" y="206" width="66" height="58" rx="12" fill="#FFFFFF" />
    <rect x="104" y="220" width="42" height="8" rx="4" fill="#00CFC6" />
    <rect x="104" y="236" width="30" height="8" rx="4" fill="#2668FD" />
  </svg>
);

export const FaqPage: React.FC<SubpageCommonProps> = ({
  isCurtainReady,
  onSelectTrack,
  onNavigatePage,
  onOpenGetStarted,
  onLogoColorChange,
}) => {
  const convoScrollRef = useRef<HTMLDivElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0.14);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    onLogoColorChange?.('#005c00');
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) {
      setScrollProgress(1);
      return;
    }

    const ctx = gsap.context(() => {
      if (convoScrollRef.current) {
        ScrollTrigger.create({
          trigger: convoScrollRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            setScrollProgress(0.14 + self.progress * 0.86);
          },
        });
      }
    });

    return () => ctx.revert();
  }, [isCurtainReady, onLogoColorChange]);

  const activeStepIndex = CONVERSATION_SCRIPT.reduce((acc, item, idx) => {
    return scrollProgress >= item.start ? idx : acc;
  }, 0);

  const studentIsWriting =
    scrollProgress < 0.23 || (scrollProgress >= 0.49 && scrollProgress < 0.71);
  const mentorIsWriting =
    (scrollProgress >= 0.23 && scrollProgress < 0.49) || scrollProgress >= 0.71;

  return (
    <main className="w-full bg-[#a7eb98] relative overflow-x-clip">
      {/* Scroll-Driven Two-Character Vector Conversation Hero */}
      <section
        ref={convoScrollRef}
        aria-label="Interactive FAQ Conversation"
        className="relative w-full min-h-[165vh] lg:min-h-[190vh] pt-[6.5rem] lg:pt-[8.25rem]"
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[44rem] pointer-events-none overflow-hidden">
          <FloatingCloudShape
            variant={2}
            scale={0.75}
            weight={0}
            isStatic
            initScale
            className="absolute top-[5.5rem] left-[-2rem] opacity-90"
          />
          <FloatingCloudShape
            variant={1}
            scale={0.7}
            weight={0}
            isStatic
            initScale
            className="absolute top-[7rem] right-[-2rem] opacity-90"
          />
        </div>

        {/* Sticky Conversation Viewport */}
        <div className="sticky top-[5.25rem] lg:top-[6rem] z-10 w-full px-5 lg:px-[3.125rem] pb-10">
          <div className="max-w-[78rem] mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 lg:mb-8">
              <div>
                <span className="tag-inverse mb-3">Frequently Asked Questions</span>
                <SplitScale
                  as="h1"
                  mode="words"
                  ready={isCurtainReady}
                  lines={['Frequently Asked', 'Questions']}
                  className="title-2 text-[#005c00]"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <p className="text-body text-[#005c00] max-w-[26rem]">
                  Scroll down to watch our student and mentor talk through every key part of
                  YadaLearn.
                </p>
                <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-xs rounded-full px-3 py-1.5 w-fit">
                  {CONVERSATION_SCRIPT.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Jump to message ${idx + 1}`}
                      onClick={() => setScrollProgress(Math.min(1, item.end + 0.01))}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        idx <= activeStepIndex
                          ? 'w-6 bg-[#2668fd]'
                          : 'w-2.5 bg-[#005c00]/25 hover:bg-[#005c00]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Rounded Vector Stage Card with Rolling Emerald Hill & Two Conversing Characters */}
            <div className="relative bg-[#eef9f8] corners-big overflow-hidden shadow-lg border-2 border-white">
              <svg
                aria-hidden="true"
                viewBox="0 0 1200 160"
                preserveAspectRatio="none"
                className="absolute bottom-0 left-0 w-full h-[5.5rem] lg:h-[7.5rem] pointer-events-none z-0"
              >
                <path
                  d="M0 70C180 15 360 95 580 52C790 12 990 88 1200 44V160H0V70Z"
                  fill="#00B351"
                />
                <circle cx="180" cy="115" r="24" fill="#FDCB40" />
                <circle cx="1020" cy="118" r="20" fill="#F780D4" />
              </svg>

              <div className="relative z-10 grid grid-cols-12 items-end gap-4 px-4 sm:px-8 lg:px-10 pt-7 lg:pt-10 pb-2">
                <div className="col-span-4 lg:col-span-3 flex flex-col items-center justify-end order-2 lg:order-1">
                  <StudentVectorCharacter isTyping={studentIsWriting && !reducedMotion} />
                </div>

                <div className="col-span-12 lg:col-span-6 order-1 lg:order-2 pb-4 lg:pb-10 flex flex-col gap-3 min-h-[18rem] lg:min-h-[22rem] justify-center">
                  {CONVERSATION_SCRIPT.map((msg) => {
                    if (scrollProgress < msg.start && !reducedMotion) {
                      return null;
                    }
                    const ratio = reducedMotion
                      ? 1
                      : Math.max(0, Math.min(1, (scrollProgress - msg.start) / (msg.end - msg.start)));
                    const charCount = Math.max(1, Math.round(ratio * msg.text.length));
                    const visibleText = msg.text.slice(0, charCount);
                    const isActivelyWriting = ratio > 0 && ratio < 1 && !reducedMotion;
                    const isStudent = msg.sender === 'student';

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isStudent ? 'items-start' : 'items-end'}`}
                      >
                        <span className="text-[0.75rem] font-bold uppercase tracking-wider text-[#005c00]/75 mb-1 px-2">
                          {msg.label}
                        </span>
                        <div
                          className={`max-w-[90%] sm:max-w-[82%] px-4 py-3 lg:px-5 lg:py-3.5 rounded-[1.35rem] shadow-sm transition-transform ${
                            isStudent
                              ? 'bg-white text-[#111111] rounded-bl-xs border border-[#005c00]/10'
                              : 'bg-[#2668fd] text-white rounded-br-xs'
                          }`}
                        >
                          <p className="text-body-small lg:text-body font-semibold">
                            {visibleText}
                            {isActivelyWriting && (
                              <span
                                aria-hidden="true"
                                className={`inline-block w-[0.14em] h-[1.05em] ml-0.5 align-middle animate-pulse ${
                                  isStudent ? 'bg-[#fd4401]' : 'bg-[#fdcb40]'
                                }`}
                              />
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="col-span-8 lg:col-span-3 flex flex-col items-center justify-end order-3">
                  <MentorVectorCharacter isTyping={mentorIsWriting && !reducedMotion} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Green Bridge + Framed Footer Card */}
      <div className="bg-[#a7eb98] w-full relative z-20 pt-4">
        <div className="h-[10rem] lg:h-[18rem] relative overflow-hidden">
          <FloatingCloudShape
            variant={2}
            scale={0.85}
            weight={0.85}
            initScale
            className="absolute top-[2rem] left-[4rem]"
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
