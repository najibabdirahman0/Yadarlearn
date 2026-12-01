import React, { useState, useEffect } from 'react';
import { X, Check, ChevronDown, Star, Search } from 'lucide-react';
import {
  FAQ_ITEMS,
  IGCSE_SUBJECTS,
  LANGUAGES_LIST,
  MEMBERSHIP_PLANS,
  TUTORS_CATALOG,
  GENERATED_IMAGES,
} from '../data/yadalearnData';
import { ModalKind } from './Header';
import { ScallopedButton } from './ScallopedButton';

interface InteractiveModalsProps {
  activeModal: ModalKind;
  onClose: () => void;
  onSwitchModal: (modal: ModalKind) => void;
}

export const InteractiveModals: React.FC<InteractiveModalsProps> = ({
  activeModal,
  onClose,
  onSwitchModal,
}) => {
  // Get Started interactive onboarding state
  const [role, setRole] = useState<'student' | 'teacher' | 'parent'>('student');
  const [studyPath, setStudyPath] = useState<'Languages' | 'IGCSE'>('Languages');
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['Spanish', 'Mathematics']);
  const [onboardingSubmitted, setOnboardingSubmitted] = useState(false);

  // Explore Tracks filter state
  const [trackFilter, setTrackFilter] = useState<'all' | 'languages' | 'igcse'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookedTutorId, setBookedTutorId] = useState<string | null>(null);

  // FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Plans state
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactRole, setContactRole] = useState('Student / Family');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (activeModal) {
      document.addEventListener('keydown', onEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onEsc);
      document.body.style.overflow = '';
    };
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const filteredTutors = TUTORS_CATALOG.filter((tutor) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      tutor.name.toLowerCase().includes(q) ||
      tutor.subjects.some((s) => s.toLowerCase().includes(q)) ||
      tutor.languages.some((l) => l.toLowerCase().includes(q));
    if (!matchesSearch) return false;
    if (trackFilter === 'languages') {
      return tutor.subjects.some((s) => LANGUAGES_LIST.includes(s));
    }
    if (trackFilter === 'igcse') {
      return tutor.subjects.some((s) => IGCSE_SUBJECTS.includes(s));
    }
    return true;
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) {
      setContactError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (!contactMessage.trim()) {
      setContactError('Please share how we can help.');
      return;
    }
    setContactError('');
    setContactSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="YadaLearn Interactive Panel"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 lg:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#f3efe0] corners-big p-6 lg:p-12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="btn-round bg-white text-[#111111] shadow-sm absolute top-5 right-5 lg:top-8 lg:right-8 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 1. GET STARTED / ONBOARDING MODAL */}
        {activeModal === 'get-started' && (
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2668fd] block mb-2">
              YadaLearn Onboarding
            </span>
            <h2 className="title-2 text-[#fd4401] mb-4">Start Your Path</h2>
            <p className="text-body text-[#111111]/80 mb-8 max-w-[52ch]">
              Choose your role on YadaLearn—student, educator, or parent—and configure your learning path across 11 languages and 10 IGCSE subjects.
            </p>

            {/* Role Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
              {(
                [
                  { id: 'student', label: 'Student', desc: '1-on-1 live classes & Aoede buddy' },
                  { id: 'teacher', label: 'Teacher', desc: 'Manage students & AI Co-Pilot' },
                  { id: 'parent', label: 'Parent', desc: 'QR linking & weekly oversight' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setRole(item.id);
                    setOnboardingSubmitted(false);
                  }}
                  className={`p-5 rounded-2xl text-left transition-all cursor-pointer border-2 ${
                    role === item.id
                      ? 'bg-white border-[#2668fd] shadow-sm'
                      : 'bg-white/60 border-transparent hover:bg-white'
                  }`}
                >
                  <span className="title-5 block text-[#111111] mb-1">{item.label}</span>
                  <span className="text-small text-[#111111]/70">{item.desc}</span>
                </button>
              ))}
            </div>

            {role !== 'parent' ? (
              <div className="bg-white rounded-2xl p-6 mb-7">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="title-5 text-[#111111]">Select Study Focus</span>
                  <div className="inline-flex rounded-full bg-[#f3efe0] p-1 gap-1">
                    {(['Languages', 'IGCSE'] as const).map((path) => (
                      <button
                        key={path}
                        type="button"
                        onClick={() => setStudyPath(path)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                          studyPath === path
                            ? 'bg-[#2668fd] text-white'
                            : 'text-[#111111]/70 hover:text-[#111111]'
                        }`}
                      >
                        {path === 'Languages' ? '11 Languages' : '10 IGCSE Subjects'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(studyPath === 'Languages' ? LANGUAGES_LIST : IGCSE_SUBJECTS).map((topic) => {
                    const active = selectedTopics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => toggleTopic(topic)}
                        className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#fd4401] text-white'
                            : 'bg-[#f3efe0] text-[#111111] hover:bg-[#fff2b7]'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-6 mb-7">
                <h3 className="title-5 text-[#111111] mb-2">Parent QR Connection</h3>
                <p className="text-body text-[#111111]/80">
                  Once registered as a Guardian, scan your child’s unique student QR code to view verified class attendance, total learning hours, completed assignments, and teacher session ratings in real time.
                </p>
              </div>
            )}

            {onboardingSubmitted ? (
              <div className="bg-[#a7eb98] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="title-5 text-[#005c00] mb-1">
                    Your {role} workspace preview is ready
                  </p>
                  <p className="text-small text-[#005c00]">
                    {role === 'parent'
                      ? 'Parent Guardian access configured with QR linking & attendance alerts.'
                      : `Matched with educators for ${
                          selectedTopics.length ? selectedTopics.join(', ') : studyPath
                        }.`}
                  </p>
                </div>
                <ScallopedButton variant="green-dark" scrollReveal={false} onClick={() => onSwitchModal('explore-tracks')}>
                  Browse Tutors
                </ScallopedButton>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <ScallopedButton variant="blue" scrollReveal={false} onClick={() => setOnboardingSubmitted(true)}>
                  Continue Setup
                </ScallopedButton>
                <button
                  type="button"
                  onClick={() => onSwitchModal('explore-tracks')}
                  className="text-body underline font-semibold text-[#111111] cursor-pointer hover:text-[#2668fd]"
                >
                  Browse educators first
                </button>
              </div>
            )}
          </div>
        )}

        {/* 2. EXPLORE TRACKS & TUTORS MODAL */}
        {activeModal === 'explore-tracks' && (
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2668fd] block mb-2">
              Verified Educators &amp; Study Paths
            </span>
            <h2 className="title-2 text-[#fd4401] mb-6">Study Paths &amp; Tutors</h2>

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-6">
              <div className="inline-flex rounded-full bg-white p-1 gap-1 self-start">
                {(
                  [
                    { id: 'all', label: 'All Tracks' },
                    { id: 'languages', label: 'Languages (11)' },
                    { id: 'igcse', label: 'IGCSE (10)' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTrackFilter(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                      trackFilter === tab.id
                        ? 'bg-[#2668fd] text-white'
                        : 'text-[#111111]/70 hover:text-[#111111]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative flex-1 max-w-xs">
                <Search className="w-4 h-4 text-[#111111]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search subject, language, tutor..."
                  className="w-full bg-white rounded-full pl-10 pr-4 py-2.5 text-sm text-[#111111] focus:outline-2 focus:outline-[#2668fd]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTutors.map((tutor) => {
                const isBooked = bookedTutorId === tutor.id;
                return (
                  <div
                    key={tutor.id}
                    className="bg-white rounded-2xl p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="title-5 text-[#111111]">{tutor.name}</h3>
                          <p className="text-small text-[#2668fd] font-semibold">
                            {tutor.role} · {tutor.experienceYears} yrs exp
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-sm font-bold text-[#111111] tabular-nums">
                          <Star className="w-4 h-4 fill-[#fdcb40] text-[#fdcb40]" />
                          {tutor.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-small text-[#111111]/80 mb-3">{tutor.bio}</p>
                      <p className="text-xs font-semibold text-[#111111]/60">
                        {tutor.subjects.join(' · ')} · {tutor.sessionsCompleted} classes ·{' '}
                        {tutor.rateRange}
                      </p>
                    </div>

                    <div className="pt-2">
                      {isBooked ? (
                        <div className="inline-flex items-center gap-2 text-sm font-bold text-[#005c00] bg-[#a7eb98] px-4 py-2 rounded-full">
                          <Check className="w-4 h-4" />
                          Trial booking requested
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setBookedTutorId(tutor.id)}
                          className="px-5 py-2.5 rounded-full bg-[#111111] text-white text-sm font-semibold hover:bg-[#2668fd] transition-colors cursor-pointer"
                        >
                          Request Live Session
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. ABOUT YADALEARN & AOEDE MODAL */}
        {activeModal === 'about' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2668fd] block mb-2">
                About YadaLearn
              </span>
              <h2 className="title-2 text-[#fd4401] mb-5">Learn Together, Clearly</h2>
              <p className="text-body text-[#111111]/85 mb-4">
                YadaLearn is a collaborative learning platform built for students, certified teachers, and parents. Learners choose between 11 global languages and 10 IGCSE subjects, joining live 1-on-1 Stream video classrooms with screen sharing and interactive waiting rooms.
              </p>
              <p className="text-body text-[#111111]/85 mb-6">
                Between live classes, students converse naturally with <strong>Aoede</strong>, our real-time Socratic voice companion featuring sub-second audio streaming, barge-in interruption, and persistent study notes—while parents monitor verified attendance via QR linking.
              </p>
              <div className="flex flex-wrap gap-3">
                <ScallopedButton variant="blue" scrollReveal={false} onClick={() => onSwitchModal('get-started')}>
                  Get started
                </ScallopedButton>
                <ScallopedButton variant="yellow" scrollReveal={false} onClick={() => onSwitchModal('faq')}>
                  Read FAQ
                </ScallopedButton>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] corners-medium overflow-hidden bg-white shadow-md">
                <img
                  src={GENERATED_IMAGES.aoedeVoice}
                  alt="Aoede conversational voice sphere study buddy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {/* 4. FAQ MODAL */}
        {activeModal === 'faq' && (
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2668fd] block mb-2">
              Frequently Asked Questions
            </span>
            <h2 className="title-2 text-[#fd4401] mb-6">Everything About YadaLearn</h2>
            <div className="flex flex-col gap-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="bg-white rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                    >
                      <span className="title-5 text-[#111111]">{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#2668fd]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-body text-[#111111]/80">{item.answer}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. MEMBERSHIP PLANS MODAL */}
        {activeModal === 'plans' && (
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2668fd] block mb-2">
              YadaLearn Memberships
            </span>
            <h2 className="title-2 text-[#fd4401] mb-6">Simple Learning Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {MEMBERSHIP_PLANS.map((plan) => {
                const chosen = selectedPlan === plan.name;
                return (
                  <div
                    key={plan.name}
                    className={`bg-white rounded-2xl p-7 flex flex-col justify-between border-2 transition-colors ${
                      chosen ? 'border-[#2668fd]' : 'border-transparent'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="title-4 text-[#111111]">{plan.name}</h3>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#fd4401]">
                          {plan.badge}
                        </span>
                      </div>
                      <p className="text-3xl font-extrabold text-[#111111] tabular-nums mb-1">
                        {plan.price}
                      </p>
                      <p className="text-small text-[#111111]/60 mb-5">{plan.period}</p>
                      <ul className="space-y-2.5 mb-6">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-small text-[#111111]/85">
                            <Check className="w-4 h-4 text-[#00b351] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <ScallopedButton
                      variant={chosen ? 'green-dark' : 'blue'}
                      scrollReveal={false}
                      onClick={() => setSelectedPlan(plan.name)}
                    >
                      {chosen ? 'Plan Selected' : `Choose ${plan.name}`}
                    </ScallopedButton>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 6. CONTACT MODAL */}
        {activeModal === 'contact' && (
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2668fd] block mb-2">
              Connect With YadaLearn
            </span>
            <h2 className="title-2 text-[#fd4401] mb-4">Questions? Let’s Talk</h2>
            {contactSent ? (
              <div className="bg-white rounded-2xl p-8 text-center">
                <h3 className="title-4 text-[#005c00] mb-2">Message Received</h3>
                <p className="text-body text-[#111111]/80 mb-6">
                  Thank you, {contactName}. Our educator &amp; family support team will respond to{' '}
                  <strong>{contactEmail}</strong> shortly.
                </p>
                <ScallopedButton
                  variant="blue"
                  scrollReveal={false}
                  onClick={() => {
                    setContactSent(false);
                    setContactName('');
                    setContactEmail('');
                    setContactMessage('');
                    onClose();
                  }}
                >
                  Done
                </ScallopedButton>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="bg-white rounded-2xl p-6 lg:p-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-small font-bold text-[#111111] block mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Amira Hassan"
                      className="w-full rounded-xl bg-[#f3efe0] px-4 py-3 text-sm text-[#111111] focus:outline-2 focus:outline-[#2668fd]"
                    />
                  </div>
                  <div>
                    <label className="text-small font-bold text-[#111111] block mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="family@example.com"
                      className="w-full rounded-xl bg-[#f3efe0] px-4 py-3 text-sm text-[#111111] focus:outline-2 focus:outline-[#2668fd]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-small font-bold text-[#111111] block mb-1.5">
                    I am a
                  </label>
                  <select
                    value={contactRole}
                    onChange={(e) => setContactRole(e.target.value)}
                    className="w-full rounded-xl bg-[#f3efe0] px-4 py-3 text-sm text-[#111111] focus:outline-2 focus:outline-[#2668fd]"
                  >
                    <option value="Student / Family">Student / Family</option>
                    <option value="Parent / Guardian">Parent / Guardian</option>
                    <option value="Language or IGCSE Teacher">Language or IGCSE Teacher</option>
                  </select>
                </div>

                <div>
                  <label className="text-small font-bold text-[#111111] block mb-1.5">
                    How can we help?
                  </label>
                  <textarea
                    rows={3}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Tell us which languages, IGCSE subjects, or teacher features you’d like to explore..."
                    className="w-full rounded-xl bg-[#f3efe0] px-4 py-3 text-sm text-[#111111] focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>

                {contactError && (
                  <p className="text-sm font-semibold text-[#fd4401]">{contactError}</p>
                )}

                <ScallopedButton type="submit" variant="blue" scrollReveal={false}>
                  Send Message
                </ScallopedButton>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
