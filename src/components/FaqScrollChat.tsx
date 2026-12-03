import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Volume2, VolumeX } from 'lucide-react';
import { FAQ_ITEMS } from '../data/yadalearnData';
import { ScallopedButton } from './ScallopedButton';
import { faqSoundEngine } from '../utils/faqSoundEngine';

gsap.registerPlugin(ScrollTrigger);

interface FaqScrollChatProps {
  onContactClick: () => void;
}

const MESSAGE_TIMES = ['09:41', '09:42', '09:43', '09:44', '09:45', '09:46'];

function renderAnimatedHeadline(lines: string[]) {
  return lines.map((line, lineIdx) => (
    <span key={lineIdx} className="block">
      {line.split('').map((ch, idx) => {
        if (ch === ' ') {
          return (
            <span key={idx} className="inline-block w-[0.26em]">
              {' '}
            </span>
          );
        }
        return (
          <span key={idx} className="faq-title-clip">
            <span className="faq-title-char inline-block will-change-transform">{ch}</span>
          </span>
        );
      })}
    </span>
  ));
}

const DoubleCheckIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    width="18"
    height="12"
    viewBox="0 0 18 12"
    fill="none"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M1.5 6.3L4.6 9.4L10.8 2.2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.4 6.3L9.5 9.4L16.2 1.8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FaqScrollChat: React.FC<FaqScrollChatProps> = ({ onContactClick }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const feedViewportRef = useRef<HTMLDivElement>(null);
  const feedListRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [isMuted, setIsMuted] = useState(false);

  // Unlock Web Audio on first user interaction
  useEffect(() => {
    const unlock = () => faqSoundEngine.unlock();
    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'touchstart',
      'keydown',
      'wheel',
      'scroll',
    ];
    events.forEach((ev) => window.addEventListener(ev, unlock, { passive: true }));
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, unlock));
    };
  }, []);

  // Single pinned, strict sequential WhatsApp-style conversation timeline:
  // - Eliminates empty vertical gaps between messages (compact gap-5 feed).
  // - Guarantees message N finishes 100% (sent + chime) before typing dots or message N+1 ever starts.
  // - Rate-limits fast scroll jumps so messages always visibly complete naturally without being skipped.
  useEffect(() => {
    ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,resize',
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = itemRefs.current.filter(Boolean) as HTMLLIElement[];
    const pinStage = pinStageRef.current;
    const feedViewport = feedViewportRef.current;
    const feedList = feedListRef.current;

    if (!pinStage || !feedViewport || !feedList || items.length === 0) return;

    if (prefersReducedMotion) {
      items.forEach((item) => {
        const fullQ = item.dataset.question || '';
        const fullA = item.dataset.answer || '';
        const qRow = item.querySelector('.faq-q-row') as HTMLElement | null;
        const aRow = item.querySelector('.faq-a-row') as HTMLElement | null;
        const qBlock = item.querySelector('.faq-question-block');
        const qText = item.querySelector('.faq-question-text');
        const qMeta = item.querySelector('.faq-question-meta');
        const qAvatar = item.querySelector('.faq-question-avatar');
        const aBlock = item.querySelector('.faq-answer-block');
        const aText = item.querySelector('.faq-answer-text');
        const aMeta = item.querySelector('.faq-answer-meta');
        const aAvatar = item.querySelector('.faq-answer-avatar');

        if (qRow) qRow.style.display = 'flex';
        if (aRow) aRow.style.display = 'flex';
        item.style.display = 'flex';
        item.classList.add('in-view');
        if (qText) qText.textContent = fullQ;
        if (aText) aText.textContent = fullA;
        qBlock?.classList.add('sent');
        qMeta?.classList.add('done');
        qAvatar?.classList.add('visible');
        aBlock?.classList.add('open', 'sent');
        aMeta?.classList.add('done');
        aAvatar?.classList.add('visible');
      });
      return;
    }

    const totalItems = items.length;
    const sentFlags = new Array<boolean>(totalItems).fill(false);
    const receivedFlags = new Array<boolean>(totalItems).fill(false);

    interface CachedItemNodes {
      item: HTMLLIElement;
      fullQuestion: string;
      fullAnswer: string;
      qRow: HTMLElement | null;
      aRow: HTMLElement | null;
      qBlock: Element | null;
      qText: Element | null;
      qCursor: HTMLElement | null;
      qMeta: Element | null;
      qAvatar: Element | null;
      typingBlock: Element | null;
      aBlock: Element | null;
      aText: Element | null;
      aCursor: HTMLElement | null;
      aMeta: Element | null;
      aAvatar: Element | null;
    }

    const cached: CachedItemNodes[] = items.map((item) => ({
      item,
      fullQuestion: item.dataset.question || '',
      fullAnswer: item.dataset.answer || '',
      qRow: item.querySelector('.faq-q-row'),
      aRow: item.querySelector('.faq-a-row'),
      qBlock: item.querySelector('.faq-question-block'),
      qText: item.querySelector('.faq-question-text'),
      qCursor: item.querySelector('.faq-question-cursor'),
      qMeta: item.querySelector('.faq-question-meta'),
      qAvatar: item.querySelector('.faq-question-avatar'),
      typingBlock: item.querySelector('.faq-typing-block'),
      aBlock: item.querySelector('.faq-answer-block'),
      aText: item.querySelector('.faq-answer-text'),
      aCursor: item.querySelector('.faq-answer-cursor'),
      aMeta: item.querySelector('.faq-answer-meta'),
      aAvatar: item.querySelector('.faq-answer-avatar'),
    }));

    const setDisplay = (el: HTMLElement | null, val: string) => {
      if (el && el.style.display !== val) {
        el.style.display = val;
      }
    };

    const setItemHidden = (n: CachedItemNodes, idx: number) => {
      setDisplay(n.item, 'none');
      setDisplay(n.qRow, 'none');
      setDisplay(n.aRow, 'none');
      n.item.classList.remove('in-view');
      n.qBlock?.classList.remove('typing', 'sent');
      n.qAvatar?.classList.remove('visible');
      n.qMeta?.classList.remove('done');
      n.typingBlock?.classList.remove('active');
      setDisplay(n.typingBlock as HTMLElement | null, 'none');
      setDisplay(n.aBlock as HTMLElement | null, 'none');
      n.aBlock?.classList.remove('typing', 'open', 'sent');
      n.aAvatar?.classList.remove('visible');
      n.aMeta?.classList.remove('done');
      if (n.qText) n.qText.textContent = '';
      if (n.aText) n.aText.textContent = '';
      setDisplay(n.qCursor, 'none');
      setDisplay(n.aCursor, 'none');
      sentFlags[idx] = false;
      receivedFlags[idx] = false;
    };

    const setItemCompleted = (n: CachedItemNodes) => {
      setDisplay(n.item, 'flex');
      setDisplay(n.qRow, 'flex');
      setDisplay(n.aRow, 'flex');
      n.item.classList.add('in-view');
      if (n.qText) n.qText.textContent = n.fullQuestion;
      if (n.aText) n.aText.textContent = n.fullAnswer;
      n.qBlock?.classList.remove('typing');
      n.qBlock?.classList.add('sent');
      n.qAvatar?.classList.add('visible');
      n.qMeta?.classList.add('done');
      setDisplay(n.qCursor, 'none');
      n.typingBlock?.classList.remove('active');
      setDisplay(n.typingBlock as HTMLElement | null, 'none');
      setDisplay(n.aBlock as HTMLElement | null, 'block');
      n.aBlock?.classList.remove('typing');
      n.aBlock?.classList.add('open', 'sent');
      n.aAvatar?.classList.add('visible');
      n.aMeta?.classList.add('done');
      setDisplay(n.aCursor, 'none');
    };

    const renderTimeline = (p: number, dir: number) => {
      // Reserve brief initial buffer [0..0.015] so first message begins crisply once stage settles
      const globalPos = Math.min(totalItems, Math.max(0, ((p - 0.015) / 0.965) * totalItems));
      const activeIdx = Math.min(totalItems - 1, Math.floor(globalPos));

      cached.forEach((n, idx) => {
        if (idx < activeIdx) {
          setItemCompleted(n);
          sentFlags[idx] = true;
          receivedFlags[idx] = true;
          return;
        }

        if (idx > activeIdx) {
          setItemHidden(n, idx);
          return;
        }

        const local = Math.min(1, Math.max(0, globalPos - activeIdx));

        if (local <= 0.005) {
          setItemHidden(n, idx);
          return;
        }

        // Strict sequential lifecycle for card `idx`:
        // 0.005 .. 0.36  -> Student writes Question letter by letter (bubble grows dynamically)
        // 0.36  .. 0.50  -> Question finished 100% -> marked Sent (✓✓ + send sound) & Specialist typing dots
        // 0.50  .. 0.90  -> Specialist writes Answer letter by letter (bubble grows dynamically)
        // 0.90  .. 1.00  -> Answer finished 100% -> marked Delivered (✓✓ + receive sound) & brief beat
        setDisplay(n.item, 'flex');
        setDisplay(n.qRow, 'flex');
        n.item.classList.add('in-view');
        n.qAvatar?.classList.add('visible');

        if (local < 0.36) {
          const qProg = Math.min(1, Math.max(0, (local - 0.005) / 0.355));
          const chars = Math.max(1, Math.floor(qProg * n.fullQuestion.length));
          if (n.qText) n.qText.textContent = n.fullQuestion.slice(0, chars);

          n.qBlock?.classList.add('typing');
          n.qBlock?.classList.remove('sent');
          setDisplay(n.qCursor, 'inline-block');
          n.qMeta?.classList.remove('done');

          setDisplay(n.aRow, 'none');
          n.typingBlock?.classList.remove('active');
          setDisplay(n.typingBlock as HTMLElement | null, 'none');
          setDisplay(n.aBlock as HTMLElement | null, 'none');
          n.aBlock?.classList.remove('typing', 'open', 'sent');
          n.aAvatar?.classList.remove('visible');
          n.aMeta?.classList.remove('done');
          if (n.aText) n.aText.textContent = '';
          setDisplay(n.aCursor, 'none');

          sentFlags[idx] = false;
          receivedFlags[idx] = false;
        } else if (local < 0.50) {
          if (n.qText) n.qText.textContent = n.fullQuestion;
          n.qBlock?.classList.remove('typing');
          n.qBlock?.classList.add('sent');
          setDisplay(n.qCursor, 'none');
          n.qMeta?.classList.add('done');

          if (dir >= 0 && !sentFlags[idx]) {
            sentFlags[idx] = true;
            faqSoundEngine.playMessengerSend(0.45);
          }

          setDisplay(n.aRow, 'flex');
          n.aAvatar?.classList.add('visible');
          setDisplay(n.typingBlock as HTMLElement | null, 'block');
          n.typingBlock?.classList.add('active');
          setDisplay(n.aBlock as HTMLElement | null, 'none');
          n.aBlock?.classList.remove('typing', 'open', 'sent');
          n.aMeta?.classList.remove('done');
          if (n.aText) n.aText.textContent = '';
          setDisplay(n.aCursor, 'none');
          receivedFlags[idx] = false;
        } else {
          if (n.qText) n.qText.textContent = n.fullQuestion;
          n.qBlock?.classList.remove('typing');
          n.qBlock?.classList.add('sent');
          setDisplay(n.qCursor, 'none');
          n.qMeta?.classList.add('done');
          sentFlags[idx] = true;

          setDisplay(n.aRow, 'flex');
          n.aAvatar?.classList.add('visible');
          n.typingBlock?.classList.remove('active');
          setDisplay(n.typingBlock as HTMLElement | null, 'none');
          setDisplay(n.aBlock as HTMLElement | null, 'block');
          n.aBlock?.classList.add('open');

          const aProg = Math.min(1, Math.max(0, (local - 0.50) / 0.40));
          const aChars = Math.max(1, Math.floor(aProg * n.fullAnswer.length));
          const isAnsDone = aProg >= 1 || aChars >= n.fullAnswer.length;

          if (n.aText) {
            n.aText.textContent = isAnsDone ? n.fullAnswer : n.fullAnswer.slice(0, aChars);
          }

          if (isAnsDone) {
            n.aBlock?.classList.remove('typing');
            n.aBlock?.classList.add('sent');
            setDisplay(n.aCursor, 'none');
            n.aMeta?.classList.add('done');

            if (dir >= 0 && !receivedFlags[idx]) {
              receivedFlags[idx] = true;
              faqSoundEngine.playMessengerReceive(0.5);
            }
          } else {
            n.aBlock?.classList.add('typing');
            n.aBlock?.classList.remove('sent');
            setDisplay(n.aCursor, 'inline-block');
            n.aMeta?.classList.remove('done');
            receivedFlags[idx] = false;
          }
        }
      });
    };

    // Start with the first question primed cleanly so there is no dead void when entering the stage
    let targetProgress = 0.025;
    let displayProgress = 0.025;
    let currentFeedY = 0;

    renderTimeline(displayProgress, 1);

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        const chars = headingRef.current.querySelectorAll('.faq-title-char');
        if (chars.length > 0) {
          gsap.fromTo(
            chars,
            { y: '108%', opacity: 0 },
            {
              y: '0%',
              opacity: 1,
              duration: 0.72,
              stagger: 0.025,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: headingRef.current,
                start: 'top 88%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      }

      ScrollTrigger.create({
        trigger: pinStage,
        start: 'top top',
        end: () => `+=${totalItems * 820}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          faqSoundEngine.unlock();
          targetProgress = Math.max(0.02, self.progress);
        },
        onLeave: () => {
          targetProgress = 1;
        },
        onLeaveBack: () => {
          targetProgress = 0.02;
        },
      });

      // Continuous RAF tick: advances displayProgress at a rate-limited conversational pace
      // so fast mouse-wheel flicks never jump/skip half-written messages or overlap Q & A cards,
      // and smoothly translates the thread upwards so the active bubble stays centered & clear of the header.
      const onTick = (_time: number, deltaMs: number) => {
        const dt = Math.min(0.05, deltaMs / 1000);
        const diff = targetProgress - displayProgress;

        if (Math.abs(diff) > 0.0002) {
          // Cap max progression speed (~0.24 progress/sec -> ~0.7s minimum per full Q&A if fast-scrolled)
          // while tracking slow scrolling 1:1 with zero lag.
          const maxStep = (diff > 0 ? 0.24 : 0.36) * dt;
          const step = Math.abs(diff) <= maxStep ? diff : Math.sign(diff) * maxStep;
          displayProgress += step;
          renderTimeline(displayProgress, diff >= 0 ? 1 : -1);
        }

        // Keep newest conversation bubble comfortably framed inside the viewport without gaps
        const maxScrollUp = Math.max(0, feedList.scrollHeight - feedViewport.clientHeight + 12);
        const targetY = -maxScrollUp;
        if (Math.abs(targetY - currentFeedY) > 0.4) {
          currentFeedY += (targetY - currentFeedY) * Math.min(1, dt * 10);
          feedList.style.transform = `translate3d(0, ${currentFeedY.toFixed(1)}px, 0)`;
        }
      };

      gsap.ticker.add(onTick);
      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        gsap.ticker.remove(onTick);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleToggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    faqSoundEngine.setMuted(nextMuted);
    if (!nextMuted) {
      faqSoundEngine.playMessengerReceive(0.35);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#44678a] pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-x-clip"
      aria-labelledby="faq-heading"
    >
      {/* Full-bleed Fixed Torn-Paper Main Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: 'url(/assets/img/faq-torn-paper-bg.jpg)' }}
      />

      {/* Compact Headline Intro Directly Above Pinned Conversation Stage */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-8">
        <header className="pt-2 pb-2 sm:pb-4 -mb-10 sm:-mb-12 flex flex-col items-center justify-center text-center">
          <h1
            ref={headingRef}
            id="faq-heading"
            className="font-black uppercase text-[#037D43] leading-[0.84] tracking-[-0.02em] select-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.25rem, 10vw, 7.25rem)',
            }}
          >
            {renderAnimatedHeadline(['MOST COMMON', 'QUESTIONS'])}
          </h1>

          <p className="mt-3 max-w-md text-sm sm:text-base font-semibold text-[#02351C]/80 leading-relaxed">
            Scroll down steadily as each question and reply unfolds message by message.
          </p>
        </header>
      </div>

      {/* Pinned WhatsApp-Style Chat Viewport (zero empty gaps, sequential lock, auto-gliding feed) */}
      <div
        ref={pinStageRef}
        className="relative z-10 w-full h-[100dvh] flex flex-col pt-20 sm:pt-24 pb-6 sm:pb-8"
      >
        <div
          ref={feedViewportRef}
          className="relative mx-auto w-full max-w-4xl flex-1 min-h-0 overflow-hidden px-4 sm:px-8"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 7%, black 96%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 7%, black 96%, transparent 100%)',
          }}
        >
          <ul
            ref={feedListRef}
            className="flex flex-col gap-5 sm:gap-6 pt-4 pb-6 will-change-transform"
          >
            {FAQ_ITEMS.map((item, idx) => {
              const stamp = MESSAGE_TIMES[idx % MESSAGE_TIMES.length];
              return (
                <li
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  data-question={item.question}
                  data-answer={item.answer}
                  className="faq-chat-item flex flex-col gap-3.5 sm:gap-4"
                >
                  {/* Left-Aligned Student Question Row */}
                  <div className="faq-q-row flex items-end justify-start gap-3 sm:gap-5 w-full">
                    <div className="faq-question-avatar faq-avatar-badge w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#037D43] border-[3px] border-[#FFFFFF] shadow-lg overflow-hidden shrink-0">
                      <img
                        src="/assets/img/faq-man.png"
                        alt="Student asking"
                        className="w-full h-full object-cover object-[56%_18%] scale-[1.12]"
                      />
                    </div>

                    <div className="faq-question-block relative w-fit max-w-[calc(100%-5rem)] sm:max-w-[74%] bg-[#F7F15C] text-[#02351C] rounded-[22px] sm:rounded-[26px] rounded-bl-[6px] border-[3px] border-[#FFFFFF] px-5 py-3.5 sm:px-6 sm:py-4">
                      <p className="text-sm sm:text-base lg:text-[17px] font-bold leading-snug break-words">
                        <span className="faq-question-text" />
                        <span className="faq-typing-cursor faq-question-cursor" aria-hidden="true">
                          |
                        </span>
                      </p>

                      <div className="faq-question-meta faq-msg-meta mt-1.5 flex items-center justify-end gap-1.5 text-[11px] font-bold text-[#02351C]/65">
                        <span>{stamp}</span>
                        <DoubleCheckIcon className="faq-msg-checks" />
                      </div>
                    </div>
                  </div>

                  {/* Right-Aligned Specialist Answer Row */}
                  <div className="faq-a-row flex items-end justify-end gap-3 sm:gap-5 w-full min-h-[4.5rem]">
                    <div className="relative flex justify-end items-end flex-1 min-w-0">
                      {/* Bouncing Typing Dots Before Answer Begins */}
                      <div
                        aria-hidden="true"
                        className="faq-typing-block bg-[#85C431] rounded-[20px] sm:rounded-[24px] rounded-br-[6px] border-[3px] border-[#FFFFFF] px-4 py-3 shadow-md pointer-events-none"
                      >
                        <div className="flex items-center gap-[6px] px-1.5 py-1">
                          <span className="faq-dot" style={{ animationDelay: '0s' }} />
                          <span className="faq-dot" style={{ animationDelay: '0.18s' }} />
                          <span className="faq-dot" style={{ animationDelay: '0.36s' }} />
                        </div>
                      </div>

                      {/* Dynamically Growing Answer Bubble */}
                      <div className="faq-answer-block relative w-fit max-w-full sm:max-w-[82%] bg-[#85C431] text-[#02351C] rounded-[22px] sm:rounded-[26px] rounded-br-[6px] border-[3px] border-[#FFFFFF] px-5 py-3.5 sm:px-6 sm:py-4 shadow-xl">
                        <p className="text-sm sm:text-base lg:text-[17px] font-bold leading-snug break-words">
                          <span className="faq-answer-text" />
                          <span className="faq-typing-cursor faq-answer-cursor" aria-hidden="true">
                            |
                          </span>
                        </p>

                        <div className="faq-answer-meta faq-msg-meta mt-1.5 flex items-center justify-end gap-1.5 text-[11px] font-bold text-[#02351C]/70">
                          <span>{stamp}</span>
                          <DoubleCheckIcon className="faq-msg-checks" />
                        </div>
                      </div>
                    </div>

                    {/* Large, Clear Circular Woman Avatar Badge */}
                    <div className="faq-answer-avatar faq-avatar-badge w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#85C431] border-[3px] border-[#FFFFFF] shadow-lg overflow-hidden shrink-0">
                      <img
                        src="/assets/img/faq-woman.png"
                        alt="YadaLearn specialist"
                        className="w-full h-full object-cover object-top scale-105"
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Bottom Contact CTA After Conversation Completes */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-8 mt-6 mb-4 flex flex-col items-center text-center gap-5">
        <p className="text-base sm:text-lg font-bold text-[#02351C]/90">
          Still have a question for our team?
        </p>
        <ScallopedButton variant="cta-blue" scrollReveal={false} onClick={onContactClick}>
          Contact us
        </ScallopedButton>
      </div>

      {/* Floating Sound Toggle Pill */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-pressed={!isMuted}
        aria-label={isMuted ? 'Unmute message sounds' : 'Mute message sounds'}
        title={isMuted ? 'Sound: Off' : 'Sound: On'}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#037D43]/95 hover:bg-[#037D43] text-[#F4F4F2] border-2 border-[#F4F4F2]/90 px-3.5 py-2 shadow-lg backdrop-blur-sm transition-transform hover:scale-105 cursor-pointer"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-[#F7F15C]" />
        ) : (
          <Volume2 className="w-4 h-4 text-[#F7F15C]" />
        )}
        <span className="text-xs font-bold tracking-wide">
          {isMuted ? 'Sound Off' : 'Sound On'}
        </span>
      </button>
    </section>
  );
};
