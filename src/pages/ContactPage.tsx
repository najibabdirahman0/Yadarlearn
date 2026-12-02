import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProgramTrack } from '../data/yadalearnData';
import { LottieAnimation } from '../components/LottieAnimation';
import {
  FloatingCloudShape,
  OrganicChevronIcon,
  ScallopedButton,
} from '../components/ScallopedButton';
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

export const ContactPage: React.FC<SubpageCommonProps> = ({
  isCurtainReady,
  onSelectTrack,
  onNavigatePage,
  onOpenGetStarted,
  onLogoColorChange,
}) => {
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const pinkPatternRectRef = useRef<SVGRectElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    onLogoColorChange?.('#2668fd');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (heroWrapRef.current && pinkPatternRectRef.current) {
        gsap.to(pinkPatternRectRef.current, {
          y: 220,
          ease: 'none',
          scrollTrigger: {
            trigger: heroWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (heroWrapRef.current && cardWrapRef.current && isCurtainReady) {
        const groups = heroWrapRef.current.querySelectorAll('.scale-group');
        gsap.set(groups, { transformOrigin: 'center center', scale: 0.9, opacity: 0 });
        gsap.fromTo(
          cardWrapRef.current,
          { opacity: 0, y: '10%' },
          { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }
        );
        gsap.to(groups, { opacity: 1, duration: 0.25, delay: 0.25, stagger: 0.08 });
        gsap.to(groups, {
          scale: 1,
          ease: 'elastic.out(1, 1)',
          duration: 1.15,
          delay: 0.25,
          stagger: 0.08,
        });
      }
    });

    return () => ctx.revert();
  }, [isCurtainReady, onLogoColorChange]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg('Drop your first and last name so we know who we are replying to.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!subject) {
      setErrorMsg('Please pick a subject.');
      return;
    }
    if (!message.trim()) {
      setErrorMsg('Tell us a little about how we can help.');
      return;
    }
    if (!agreeToTerms) {
      setErrorMsg('Please check the agreement box to submit.');
      return;
    }
    setErrorMsg('');
    setSent(true);
  };

  return (
    <main className="w-full bg-[#cff2f1] max-lg:pt-[4.0625rem] overflow-hidden">
      {/* Reference Contact Sky + Pink Hill Panorama SVG + Main/Plant Lotties */}
      <div ref={heroWrapRef} className="w-full lg:h-[35.5625rem] relative overflow-hidden">
        <svg
          aria-hidden="true"
          className="w-full h-auto lg:h-full lg:w-auto absolute inset-0 mx-auto z-10 pointer-events-none"
          width="1512"
          height="525"
          viewBox="0 0 1512 525"
          fill="none"
        >
          <path
            d="M308.811 103.637C359.298 103.637 400.29 144.608 400.29 195.051V204.11C400.29 227.4 381.366 246.303 358.065 246.303H259.546C236.234 246.303 217.32 227.389 217.32 204.11V195.051C217.32 144.597 258.312 103.637 308.8 103.637H308.811Z"
            fill="white"
          />
          <path
            d="M414.151 190.533H203.47C164.05 190.533 132.083 222.467 132.083 261.877C132.083 301.287 164.05 333.221 203.47 333.221H414.141C453.572 333.221 485.528 301.276 485.528 261.877C485.528 222.478 453.561 190.533 414.141 190.533H414.151Z"
            fill="white"
          />
        </svg>

        <div className="absolute top-0 left-[-4.5%] w-[113%] h-auto z-10 opacity-100 scale-group lottie-clean pointer-events-none">
          <LottieAnimation
            path="/assets/lottie/0Contact_main.json"
            renderer="svg"
            loop
            autoplay
            className="w-full h-auto"
          />
        </div>

        <svg
          aria-hidden="true"
          className="w-full h-auto lg:h-full lg:w-auto mx-auto block relative z-[12] pointer-events-none"
          width="1512"
          height="525"
          viewBox="0 0 1512 525"
          fill="none"
        >
          <defs>
            <pattern id="yadaHillPattern" x="0" y="0" width="189" height="33" patternUnits="userSpaceOnUse">
              <rect width="189" height="33" fill="#FF5FDF" />
              <path
                d="M0 12C47.993 12 47.993 25.6499 95.9861 25.6499C143.979 25.6499 143.979 12 191.972 12C239.965 12 239.965 25.6499 287.958 25.6499C335.951 25.6499 335.951 12 383.944 12"
                stroke="#BE5AFF"
                strokeWidth="13.6499"
                strokeMiterlimit="10"
              />
            </pattern>
            <clipPath id="yada-contact-hill">
              <path d="M922.442 541.642C908.603 508.399 875.796 485.032 837.522 485.032C821.555 485.032 806.537 489.103 793.462 496.252C761.659 441.366 702.288 404.423 634.251 404.423C548.774 404.423 476.939 462.692 456.301 541.642H922.442Z" />
            </clipPath>
          </defs>
          <rect x="1243" y="454" width="58" height="142" fill="#FD4401" />
          <path
            d="M1224.19 392.821C1202.38 386.098 1188 374.639 1188 361.662C1188 347.234 1205.72 334.738 1231.71 328.44C1218.17 321.576 1209.51 311.098 1209.51 299.355C1209.51 278.63 1236.44 261.866 1269.65 261.866C1302.86 261.866 1329.78 278.651 1329.78 299.355C1329.78 311.087 1321.13 321.587 1307.58 328.44C1333.57 334.716 1351.29 347.234 1351.29 361.662C1351.29 374.639 1336.93 386.076 1315.1 392.821C1336.91 399.544 1351.29 411.004 1351.29 423.98C1351.29 444.695 1314.74 461.469 1269.66 461.469C1224.57 461.469 1188.02 444.673 1188.02 423.98C1188.02 411.004 1202.4 399.566 1224.21 392.821H1224.18H1224.19Z"
            fill="#2668FD"
          />
          <g clipPath="url(#yada-contact-hill)">
            <rect
              ref={pinkPatternRectRef}
              width="1000"
              height="1000"
              y="-400"
              fill="url(#yadaHillPattern)"
            />
          </g>
        </svg>

        <div className="absolute top-[21%] left-[-13%] w-[44%] h-auto z-14 opacity-100 scale-group lottie-clean pointer-events-none">
          <LottieAnimation
            path="/assets/lottie/0Contact_plant.json"
            renderer="svg"
            loop
            autoplay
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Reference White Contact Form Card */}
      <div ref={cardWrapRef} className="px-5 lg:px-[3.125rem] w-full mb-[4.1875rem]">
        <div className="relative max-lg:grid max-lg:px-5 lg:grid-full-no-padding bg-white corners-small max-lg:py-[1.5625rem] lg:py-24">
          <div className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-4 lg:pr-5 flex flex-col items-start justify-start max-lg:mb-10 gap-5">
            <h1 className="title-4">
              Questions on tutors, Aoede AI, or Parent QR setup? Hit us up.
            </h1>
            <div className="flex flex-col text-body text-black/80 gap-1">
              <a href="mailto:hello@yadalearn.com" className="underline hover:text-[#2668fd]">
                hello@yadalearn.com
              </a>
              <p>Global access across eleven languages and ten IGCSE subjects</p>
            </div>
            <div className="text-body text-black/75">
              <p className="font-bold text-black">Support Desk Hours</p>
              <p>Educator replies daily within one business day while Aoede stays available every hour</p>
            </div>
          </div>

          <div className="col-start-1 col-span-12 lg:col-start-7 lg:col-span-5">
            {sent ? (
              <div className="py-4">
                <h2 className="title-4 text-[#2668fd] mb-4">Message sent!</h2>
                <p className="text-body text-black/80 mb-6">
                  Got it, {firstName}. Someone on our YadaLearn educator desk will hit{' '}
                  <strong>{email}</strong> back within one business day. In the meantime, feel free
                  to check out our tutors or FAQ.
                </p>
                <div className="flex flex-wrap gap-3">
                  <ScallopedButton
                    variant="cta-blue"
                    scrollReveal={false}
                    onClick={() => {
                      setSent(false);
                      setFirstName('');
                      setLastName('');
                      setEmail('');
                      setPhone('');
                      setSubject('');
                      setMessage('');
                      setAgreeToTerms(false);
                    }}
                  >
                    Send Another
                  </ScallopedButton>
                  <ScallopedButton
                    variant="cta-yellow"
                    scrollReveal={false}
                    onClick={() => onNavigatePage('plans-tutors')}
                  >
                    Browse Tutors
                  </ScallopedButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-x-5 gap-y-6">
                <div className="col-span-2 lg:col-span-1">
                  <label htmlFor="firstName" className="block text-body-small mb-2">
                    First Name*
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Maya"
                    className="w-full px-4 py-3 rounded-lg text-body-small h-[4.375rem] bg-[#eef9f8] focus:outline-none focus:ring-2 focus:ring-[#2668fd]"
                  />
                </div>

                <div className="col-span-2 lg:col-span-1">
                  <label htmlFor="lastName" className="block text-body-small mb-2">
                    Last Name*
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Khalid"
                    className="w-full px-4 py-3 rounded-lg text-body-small h-[4.375rem] bg-[#eef9f8] focus:outline-none focus:ring-2 focus:ring-[#2668fd]"
                  />
                </div>

                <div className="col-span-2">
                  <label htmlFor="email" className="block text-body-small mb-2">
                    Email Address*
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="family@example.com"
                    className="w-full px-4 py-3 rounded-lg text-body-small h-[4.375rem] bg-[#eef9f8] focus:outline-none focus:ring-2 focus:ring-[#2668fd]"
                  />
                </div>

                <div className="col-span-2">
                  <label htmlFor="phone" className="block text-body-small mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 234-5678"
                    className="w-full px-4 py-3 rounded-lg text-body-small h-[4.375rem] bg-[#eef9f8] focus:outline-none focus:ring-2 focus:ring-[#2668fd]"
                  />
                </div>

                <div className="col-span-2">
                  <label htmlFor="subject" className="block text-body-small mb-2">
                    Subject*
                  </label>
                  <div className="w-full h-[4.375rem] relative">
                    <span className="btn-round !w-10 !h-10 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center z-10 !bg-transparent">
                      <OrganicChevronIcon className="h-[0.55rem] w-auto" fill="#2668FD" />
                    </span>
                    <select
                      id="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full h-full px-4 rounded-lg text-body-small bg-[#eef9f8] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2668fd]"
                    >
                      <option value="">Choose a subject</option>
                      <option value="Live 1-on-1 Tutor Matching">Live 1-on-1 Tutor Matching</option>
                      <option value="IGCSE Subject Coaching">IGCSE Subject Coaching</option>
                      <option value="Aoede AI Study Buddy">Aoede AI Study Buddy</option>
                      <option value="Parent QR Linking & Billing">Parent QR Linking &amp; Billing</option>
                      <option value="Become a YadaLearn Tutor">Become a YadaLearn Tutor</option>
                    </select>
                  </div>
                </div>

                <div className="col-span-2">
                  <label htmlFor="message" className="block text-body-small mb-2">
                    Message*
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Drop the language, IGCSE exam goals, or account questions you need help with..."
                    className="w-full px-4 py-3 rounded-lg text-body-small bg-[#eef9f8] resize-none min-h-[12rem] focus:outline-none focus:ring-2 focus:ring-[#2668fd]"
                  />
                </div>

                <div className="col-span-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreeToTerms}
                      onChange={(e) => setAgreeToTerms(e.target.checked)}
                      className="w-5 h-5 rounded mt-0.5 bg-[#eef9f8] accent-[#2668fd]"
                    />
                    <span className="text-body-small text-black/80">
                      I accept YadaLearn privacy &amp; support contact terms
                    </span>
                  </label>
                </div>

                {errorMsg && (
                  <div className="col-span-2 text-small font-semibold text-[#fd4401]">
                    {errorMsg}
                  </div>
                )}

                <div className="col-span-2 flex justify-start pt-2">
                  <ScallopedButton type="submit" variant="cta-blue" scrollReveal={false}>
                    Submit
                  </ScallopedButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Blue Sky Bridge + Framed Footer Card */}
      <div className="bg-[#cff2f1] w-full relative z-20 pt-2">
        <div className="h-[8rem] lg:h-[16rem] relative overflow-hidden">
          <FloatingCloudShape
            variant={2}
            scale={0.75}
            weight={0.75}
            initScale
            className="absolute top-[1rem] right-[4rem]"
          />
        </div>
        <FramedFooterCard
          peekTrackId="hub"
          onSelectTrack={onSelectTrack}
          onNavigatePage={onNavigatePage}
          onOpenGetStarted={onOpenGetStarted}
        />
      </div>
    </main>
  );
};
