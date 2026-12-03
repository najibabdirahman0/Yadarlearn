export interface ProgramTrack {
  id: 'languages' | 'igcse' | 'aoede' | 'hub';
  title: string;
  tag: string;
  summary: string;
  primaryColor: string;
  secondaryColor: string;
  curtainBg: string;
  curtainFan1: string;
  curtainFan2: string;
  cardBg: string;
  cardTitleColor: string;
  nextTitle: string;
  nextCtaLabel: string;
  nextBg: string;
  nextTextColor: string;
  nextCtaClass: string;
  logoNextColor: string;
  previewImage: string;
  highlights: string[];
}

export interface PillarCard {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  titleColor: string;
  textColor: string;
  iconKey: 'video' | 'aoede' | 'subjects' | 'hub';
}

export interface TutorProfile {
  id: string;
  name: string;
  role: string;
  subjects: string[];
  languages: string[];
  rating: number;
  sessionsCompleted: number;
  rateRange: string;
  experienceYears: number;
  bio: string;
}

export interface FAQItem {
  id: string;
  category: 'Getting Started' | 'Classes & Aoede';
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  accentStyle: 'quotes' | 'blob';
}

export const GENERATED_IMAGES = {
  languagesTrack: '/assets/img/yadalearn-story-hero.jpg',
  igcseTrack: '/assets/img/yadalearn-community.jpg',
  aoedeVoice: '/assets/img/yadalearn-portrait-2.jpg',
  hubTrack: '/assets/img/yadalearn-portrait-1.jpg',
  storyNav: '/assets/img/yadalearn-story-hero.jpg',
  faqNav: '/assets/img/yadalearn-community.jpg',
  contactNav: '/assets/img/yadalearn-portrait-2.jpg',
  descLanguages: '/assets/img/yadalearn-story-hero.jpg',
  descIgcse: '/assets/img/yadalearn-community.jpg',
  descAoede: '/assets/img/yadalearn-portrait-2.jpg',
  descHub: '/assets/img/yadalearn-portrait-1.jpg',
  portraitOne: '/assets/img/yadalearn-portrait-1.jpg',
  portraitTwo: '/assets/img/yadalearn-portrait-2.jpg',
} as const;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      '“Honestly, YadaLearn took my Spanish from awkward textbook phrases to actually vibing in real convos. Aoede at midnight before my oral exam was a total lifesaver.”',
    author: 'Jordan S.',
    role: 'IGCSE & Spanish Student',
    image: GENERATED_IMAGES.portraitOne,
    accentStyle: 'quotes',
  },
  {
    id: 'test-2',
    quote:
      '“As a tutor, having live HD video rooms and the Aoede Co-Pilot in one spot means less prep stress and way more energy for my students.”',
    author: 'Maya R.',
    role: 'Certified Language Educator',
    image: GENERATED_IMAGES.portraitTwo,
    accentStyle: 'blob',
  },
];

export interface MaskImageConfig {
  href: string;
  width: number;
  height: number;
  scale?: number;
  x?: number;
  y?: number;
}

export const TRACK_MASK_IMAGES: Record<ProgramTrack['id'], MaskImageConfig> = {
  languages: {
    href: GENERATED_IMAGES.descLanguages,
    width: 1200,
    height: 801,
  },
  igcse: {
    href: GENERATED_IMAGES.descIgcse,
    width: 1212,
    height: 809,
    scale: 1.1,
    x: -270,
    y: 10,
  },
  aoede: {
    href: GENERATED_IMAGES.descAoede,
    width: 1169,
    height: 1754,
  },
  hub: {
    href: GENERATED_IMAGES.descHub,
    width: 1170,
    height: 1755,
    scale: 1,
    x: -20,
    y: -50,
  },
};

export const PROGRAM_TRACKS: ProgramTrack[] = [
  {
    id: 'languages',
    title: 'Talk Like a Local',
    tag: '11 Global Languages',
    summary:
      'Zero awkward pauses. Live 1-on-1 convos, 24/7 Aoede voice practice, and tutors who actually get you.',
    primaryColor: '#fdcb40',
    secondaryColor: '#fff2b7',
    curtainBg: '#2668fd',
    curtainFan1: '#fd4401',
    curtainFan2: '#fff2b7',
    cardBg: '#fd4401',
    cardTitleColor: '#fff2b7',
    nextTitle: 'IGCSEs, No Stress',
    nextCtaLabel: 'Explore IGCSE',
    nextBg: '#00b351',
    nextTextColor: '#a7eb98',
    nextCtaClass: 'cta-green-dark',
    logoNextColor: '#005c00',
    previewImage: GENERATED_IMAGES.languagesTrack,
    highlights: [
      'English, Spanish, French, German & Italian',
      'Mandarin, Japanese, Korean, Arabic, Portuguese & Hindi',
      'Chill beginner convos all the way to fluent banter',
    ],
  },
  {
    id: 'igcse',
    title: 'IGCSEs, No Stress',
    tag: '10 Core Subjects',
    summary:
      'Turn scary past papers into light work with certified tutors who make tough topics actually click.',
    primaryColor: '#00b351',
    secondaryColor: '#a7eb98',
    curtainBg: '#005c00',
    curtainFan1: '#00b351',
    curtainFan2: '#a7eb98',
    cardBg: '#005c00',
    cardTitleColor: '#a7eb98',
    nextTitle: 'Your AI Study Bestie',
    nextCtaLabel: 'Meet Aoede',
    nextBg: '#f780d4',
    nextTextColor: '#f5cbff',
    nextCtaClass: 'cta-purple',
    logoNextColor: '#6b3088',
    previewImage: GENERATED_IMAGES.igcseTrack,
    highlights: [
      'Maths, Physics, Chemistry, Biology & Computer Science',
      'English, History, Geography, Economics & Business',
      'Past-paper walkthroughs, exam hacks & weekly check-ins',
    ],
  },
  {
    id: 'aoede',
    title: 'Your AI Study Bestie',
    tag: '24/7 Voice Buddy',
    summary:
      'Talk it out anytime. Aoede listens, drops real-time hints, and keeps your study notes locked in.',
    primaryColor: '#f780d4',
    secondaryColor: '#f5cbff',
    curtainBg: '#6b3088',
    curtainFan1: '#f780d4',
    curtainFan2: '#f5cbff',
    cardBg: '#6b3088',
    cardTitleColor: '#f5cbff',
    nextTitle: 'Parents & Tutors, Synced',
    nextCtaLabel: 'Explore Family Hub',
    nextBg: '#2cd1d0',
    nextTextColor: '#b9ecea',
    nextCtaClass: 'cta-red-dark',
    logoNextColor: '#ae0c36',
    previewImage: GENERATED_IMAGES.aoedeVoice,
    highlights: [
      'Natural voice and text chat so you can talk out loud or type anytime',
      'Subject-aware homework hints and automatic assignment detection',
      'Persistent chat history that keeps your study notes ready before exams',
    ],
  },
  {
    id: 'hub',
    title: 'Parents & Tutors, Synced',
    tag: 'QR Link & Dashboards',
    summary:
      'One quick QR scan links parents to their child so everyone sees live classes, assignments, and progress with zero endless email threads.',
    primaryColor: '#2cd1d0',
    secondaryColor: '#b9ecea',
    curtainBg: '#ae0c36',
    curtainFan1: '#2cd1d0',
    curtainFan2: '#b9ecea',
    cardBg: '#ae0c36',
    cardTitleColor: '#b9ecea',
    nextTitle: 'Talk Like a Local',
    nextCtaLabel: 'Explore Languages',
    nextBg: '#fdcb40',
    nextTextColor: '#fff2b7',
    nextCtaClass: 'cta-primary',
    logoNextColor: '#2668fd',
    previewImage: GENERATED_IMAGES.hubTrack,
    highlights: [
      'Instant QR code linking for parents with zero setup headache',
      'Live class counts, assignment updates, and progress tracking in one view',
      'Direct teacher chat plus dedicated student, teacher, and parent dashboards',
    ],
  },
];

/* 4-card YadaLearn pillar deck palette: Yellow -> Blue -> White -> Red */
export const PILLAR_CARDS: PillarCard[] = [
  {
    id: 'live-classes',
    title: 'Live 1-on-1 Video Vibes',
    description:
      'Hop into crisp HD video classrooms with real teachers, built-in screen sharing, live chat, and zero clunky downloads.',
    bgColor: '#fdcb40',
    titleColor: '#fd4401',
    textColor: '#000000',
    iconKey: 'video',
  },
  {
    id: 'aoede-buddy',
    title: 'Aoede Study Companion',
    description:
      'Stuck on homework at midnight? Talk or text with Aoede for subject-specific hints, assignment help, and saved study chats.',
    bgColor: '#2668fd',
    titleColor: '#fdcb40',
    textColor: '#ffffff',
    iconKey: 'aoede',
  },
  {
    id: 'study-paths',
    title: 'Languages & IGCSEs',
    description:
      'Pick your mix across 11 global languages or 10 IGCSE subjects, from Spanish and Mandarin to Maths, Physics, and Chemistry.',
    bgColor: '#ffffff',
    titleColor: '#fd4401',
    textColor: '#000000',
    iconKey: 'subjects',
  },
  {
    id: 'parent-teacher',
    title: 'Parent & Teacher Hub',
    description:
      'Parents scan one QR code to track live classes, assignments, and progress, while teachers manage schedules and message families in one place.',
    bgColor: '#fd4401',
    titleColor: '#fff2b7',
    textColor: '#ffffff',
    iconKey: 'hub',
  },
];

export const GETTING_STARTED_STEPS = [
  {
    id: 'step-1',
    title: 'Pick Your Role & Path',
    description:
      'Jump in as a student, teacher, or parent and choose from 11 languages or 10 core IGCSE subjects.',
  },
  {
    id: 'step-2',
    title: 'Match With Your Teacher',
    description:
      'Browse real teachers by subject, open calendar slots, and student ratings, then book your session in seconds.',
  },
  {
    id: 'step-3',
    title: 'Learn & Level Up',
    description:
      'Join live video classrooms, study daily with Aoede, and keep parents synced with one quick QR scan.',
  },
];

export const LANGUAGES_LIST = [
  'English',
  'Spanish',
  'French',
  'German',
  'Italian',
  'Portuguese',
  'Mandarin',
  'Japanese',
  'Korean',
  'Arabic',
  'Hindi',
];

export const IGCSE_SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'History',
  'Geography',
  'Economics',
  'Business',
  'Computer Science',
];

export interface CareerBenefit {
  id: string;
  title: string;
  description: string;
}

export const CAREER_BENEFITS: CareerBenefit[] = [
  {
    id: 'ben-1',
    title: '100% Flexible Remote Hours',
    description: 'Set your own live teaching calendar from anywhere with zero rigid commutes or micromanaging.',
  },
  {
    id: 'ben-2',
    title: 'Dual Path Teaching',
    description: 'Teach global languages, IGCSE subjects, or both inside one clean teacher dashboard.',
  },
  {
    id: 'ben-3',
    title: 'Real Community, Zero Corporate Stiffness',
    description: 'Work alongside educators who genuinely love languages, sciences, and making tough ideas click.',
  },
  {
    id: 'ben-4',
    title: 'Transparent Weekly Payouts',
    description: 'Clean, predictable session rates with instant tracking inside your YadaLearn teacher dashboard.',
  },
  {
    id: 'ben-5',
    title: 'Built-In HD Video Classrooms',
    description: 'No juggling extra meeting links or add-ons. Screen sharing, chat, and session scheduling are all native.',
  },
  {
    id: 'ben-6',
    title: 'Growth & Mentorship Stipends',
    description: 'Level up your teaching craft with annual workshop budgets and peer coaching circles.',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Getting Started',
    question: 'What languages and IGCSE subjects can I actually take?',
    answer:
      'You can mix and match across 11 global languages (English, Spanish, French, German, Italian, Portuguese, Mandarin, Japanese, Korean, Arabic, Hindi) and 10 core IGCSE subjects (Maths, Physics, Chemistry, Biology, English, History, Geography, Economics, Business, Computer Science).',
  },
  {
    id: 'faq-2',
    category: 'Getting Started',
    question: 'How fast can I book my first live session?',
    answer:
      'In under two minutes. Pick your role, select the languages or IGCSE subjects you want, browse open teacher calendar slots, and lock in your session with zero paperwork or awkward phone calls.',
  },
  {
    id: 'faq-3',
    category: 'Getting Started',
    question: 'What do the Go Premium plans look like?',
    answer:
      'You can hop in free during onboarding, then unlock unlimited access to all courses and teachers, instant booking, priority support, and exclusive lessons with Monthly ($9.99 per month) or Annual ($4.99 per month billed as $59.88 per year, Save 50%).',
  },
  {
    id: 'faq-4',
    category: 'Classes & Aoede',
    question: 'How does Aoede, the AI study companion, actually work?',
    answer:
      'Aoede supports both real-time voice chat and text messaging right inside your subject workspace. It detects your active assignments, walks you step by step until concepts click, and saves your study history automatically.',
  },
  {
    id: 'faq-5',
    category: 'Classes & Aoede',
    question: 'How do parents stay in the loop without hovering?',
    answer:
      'Parents scan a quick QR code from the student dashboard to link accounts securely. They get clean, real-time updates on live classes, assignments, performance, and progress, plus direct teacher messaging.',
  },
  {
    id: 'faq-6',
    category: 'Classes & Aoede',
    question: 'What tools do teachers get on YadaLearn?',
    answer:
      'Teachers get built-in HD video classrooms with screen sharing and chat, simple weekly calendar management, student progress tracking, and direct messaging with both students and linked parents.',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: 'Monthly Plan',
    price: '$9.99',
    period: 'per month',
    badge: 'Flexible',
    features: [
      'Unlimited access to all courses and teachers',
      'Instant booking and priority support',
      'Full Aoede voice and text study companion',
    ],
  },
  {
    name: 'Annual Plan',
    price: '$4.99',
    period: 'per month, billed as $59.88 per year',
    badge: 'Save 50%',
    features: [
      'Everything in Monthly Plan',
      'Most Popular family and student value',
      'Exclusive lessons, materials, and priority support',
    ],
  },
];
