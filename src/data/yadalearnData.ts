export interface ProgramTrack {
  id: 'languages' | 'igcse' | 'aoede' | 'hub';
  title: string;
  tag: string;
  summary: string;
  primaryColor: string;
  secondaryColor: string;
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
  question: string;
  answer: string;
}

export const GENERATED_IMAGES = {
  languagesTrack: '/assets/img/nav/programs/0-to-3.jpg',
  igcseTrack: '/assets/img/nav/programs/3-to-18.jpg',
  aoedeVoice: '/assets/img/nav/programs/18-to-65.jpg',
  hubTrack: '/assets/img/nav/programs/65-and-plus.jpg',
  storyNav: '/assets/img/nav/pages/our-story.jpg',
  faqNav: '/assets/img/nav/pages/faq.jpg',
  contactNav: '/assets/img/nav/pages/contact.jpg',
  descLanguages: '/assets/img/programs/program-desc-0-to-3.jpg',
  descIgcse: '/assets/img/programs/program-desc-3-to-18.jpg',
  descAoede: '/assets/img/programs/program-desc-18-to-65.jpg',
  descHub: '/assets/img/programs/program-desc-65-and-plus.jpg',
} as const;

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
    title: 'Live Language Mastery',
    tag: '11 Global Languages',
    summary:
      'Nurturing fluency through live video lessons, Aoede voice practice, and educator guidance.',
    primaryColor: '#fdcb40',
    secondaryColor: '#fff2b7',
    cardBg: '#fd4401',
    cardTitleColor: '#fff2b7',
    nextTitle: 'IGCSE Academics',
    nextCtaLabel: 'Explore IGCSE',
    nextBg: '#00b351',
    nextTextColor: '#a7eb98',
    nextCtaClass: 'cta-green-dark',
    logoNextColor: '#005c00',
    previewImage: GENERATED_IMAGES.languagesTrack,
    highlights: [
      'English, Spanish, French, German & Italian',
      'Mandarin, Japanese, Korean, Arabic, Portuguese & Hindi',
      'Beginner, Intermediate & Advanced conversation tracks',
    ],
  },
  {
    id: 'igcse',
    title: 'IGCSE Academics',
    tag: '10 Core Subjects',
    summary:
      'Helping students master exams, weak topics, and past papers with certified tutors.',
    primaryColor: '#00b351',
    secondaryColor: '#a7eb98',
    cardBg: '#005c00',
    cardTitleColor: '#a7eb98',
    nextTitle: 'Aoede AI Study Buddy',
    nextCtaLabel: 'Explore Aoede',
    nextBg: '#f780d4',
    nextTextColor: '#f5cbff',
    nextCtaClass: 'cta-purple',
    logoNextColor: '#6b3088',
    previewImage: GENERATED_IMAGES.igcseTrack,
    highlights: [
      'Mathematics, Physics, Chemistry, Biology & Computer Science',
      'English, History, Geography, Economics & Business',
      'Targeted exam prep, past papers & weekly progress reviews',
    ],
  },
  {
    id: 'aoede',
    title: 'Aoede Study Buddy',
    tag: '24/7 Voice Mentor',
    summary:
      'Providing real-time Socratic voice dialogue that adapts to every student’s pace.',
    primaryColor: '#f780d4',
    secondaryColor: '#f5cbff',
    cardBg: '#6b3088',
    cardTitleColor: '#f5cbff',
    nextTitle: 'Parent & Teacher Hub',
    nextCtaLabel: 'Explore Family Hub',
    nextBg: '#2cd1d0',
    nextTextColor: '#b9ecea',
    nextCtaClass: 'cta-red-dark',
    logoNextColor: '#ae0c36',
    previewImage: GENERATED_IMAGES.aoedeVoice,
    highlights: [
      'Sub-second bidirectional voice conversation with barge-in support',
      'Step-by-step Socratic homework hints across active subjects',
      'Private persistent study notes & assignment check-ins',
    ],
  },
  {
    id: 'hub',
    title: 'Parent & Teacher Hub',
    tag: 'QR Link & Co-Pilot',
    summary:
      'Connecting families and educators with verified attendance, ratings, and AI lesson planning.',
    primaryColor: '#2cd1d0',
    secondaryColor: '#b9ecea',
    cardBg: '#ae0c36',
    cardTitleColor: '#b9ecea',
    nextTitle: 'Live Language Mastery',
    nextCtaLabel: 'Explore Languages',
    nextBg: '#fdcb40',
    nextTextColor: '#fff2b7',
    nextCtaClass: 'cta-primary',
    logoNextColor: '#2668fd',
    previewImage: GENERATED_IMAGES.hubTrack,
    highlights: [
      'Instant student-to-parent QR code linking and messaging',
      'Real-time completed class counts, hours, and teacher ratings',
      'Teacher AI Co-Pilot for grading rubrics & discussion prompts',
    ],
  },
];

/* Exact 4-card reference palette for the 0-to-3 deck: Yellow -> Blue -> White -> Red */
export const PILLAR_CARDS: PillarCard[] = [
  {
    id: 'live-classes',
    title: 'Live 1-on-1 Video Classes',
    description:
      'Certified language and IGCSE educators lead interactive HD video sessions with screen sharing, live chat, and smooth waiting-room handoffs.',
    bgColor: '#fdcb40',
    titleColor: '#fd4401',
    textColor: '#000000',
    iconKey: 'video',
  },
  {
    id: 'aoede-buddy',
    title: 'Aoede Voice Study Buddy',
    description:
      'Our conversational AI companion streams natural voice dialogue, guides students step-by-step through weak topics, and remembers study notes.',
    bgColor: '#2668fd',
    titleColor: '#fdcb40',
    textColor: '#ffffff',
    iconKey: 'aoede',
  },
  {
    id: 'study-paths',
    title: 'Languages & IGCSE Paths',
    description:
      'Choose structured learning across 11 global languages or 10 core IGCSE subjects—from Spanish and Mandarin to Mathematics, Physics, and Chemistry.',
    bgColor: '#ffffff',
    titleColor: '#fd4401',
    textColor: '#000000',
    iconKey: 'subjects',
  },
  {
    id: 'parent-teacher',
    title: 'Parent & Teacher Hub',
    description:
      'Parents scan a QR code to monitor verified attendance, hours, and session ratings, while teachers launch the Aoede Co-Pilot for lesson planning.',
    bgColor: '#fd4401',
    titleColor: '#fff2b7',
    textColor: '#ffffff',
    iconKey: 'hub',
  },
];

export const GETTING_STARTED_STEPS = [
  {
    id: 'step-1',
    title: 'Choose Your Role & Path',
    description:
      'Join as a student, teacher, or parent and tailor your path across 11 languages or 10 IGCSE subjects.',
  },
  {
    id: 'step-2',
    title: 'Match & Book a Live Class',
    description:
      'Browse educators by subject, availability, and verified student ratings, then book your session in seconds.',
  },
  {
    id: 'step-3',
    title: 'Learn and Grow Together',
    description:
      'Meet in live video classrooms, practice daily with Aoede, and keep parents updated via instant QR linking.',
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

export const TUTORS_CATALOG: TutorProfile[] = [
  {
    id: 'tutor-maria',
    name: 'Maria Garcia',
    role: 'Language Educator',
    subjects: ['Spanish', 'English', 'History'],
    languages: ['Spanish', 'English'],
    rating: 4.9,
    sessionsCompleted: 156,
    rateRange: '$25 – $35 / hr',
    experienceYears: 8,
    bio: 'Leads conversation-first Spanish and English immersion classes for beginners through fluent speakers.',
  },
  {
    id: 'tutor-john',
    name: 'John Peterson',
    role: 'IGCSE STEM Specialist',
    subjects: ['Mathematics', 'Physics', 'Computer Science'],
    languages: ['English', 'French'],
    rating: 4.9,
    sessionsCompleted: 203,
    rateRange: '$30 – $42 / hr',
    experienceYears: 11,
    bio: 'Focuses on IGCSE past-paper mastery, step-by-step problem solving, and exam confidence.',
  },
  {
    id: 'tutor-wei',
    name: 'Li Wei',
    role: 'Mandarin & Sciences Tutor',
    subjects: ['Mandarin', 'Chemistry', 'Biology'],
    languages: ['Mandarin', 'English'],
    rating: 5.0,
    sessionsCompleted: 124,
    rateRange: '$28 – $38 / hr',
    experienceYears: 7,
    bio: 'Blends structured tone coaching in Mandarin with visual lab concept reviews for IGCSE science.',
  },
  {
    id: 'tutor-amina',
    name: 'Amina Hassan',
    role: 'Humanities & Economics Lead',
    subjects: ['Economics', 'Business', 'Geography', 'Arabic'],
    languages: ['Arabic', 'English', 'French'],
    rating: 4.8,
    sessionsCompleted: 98,
    rateRange: '$26 – $36 / hr',
    experienceYears: 9,
    bio: 'Supports IGCSE case-study writing and bilingual Arabic-English academic communication.',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What subjects and languages does YadaLearn cover?',
    answer:
      'Students can choose between two structured pathways—or combine them: 11 world languages (English, Spanish, French, German, Italian, Portuguese, Mandarin, Japanese, Korean, Arabic, Hindi) and 10 core IGCSE subjects (Mathematics, Physics, Chemistry, Biology, English, History, Geography, Economics, Business, Computer Science).',
  },
  {
    id: 'faq-2',
    question: 'How does the Aoede AI Study Buddy work?',
    answer:
      'Aoede is a real-time conversational voice and text companion powered by bidirectional audio streaming. Students can speak naturally, interrupt mid-sentence to ask follow-up questions, and get Socratic step-by-step guidance tailored to their enrolled subjects and pending assignments.',
  },
  {
    id: 'faq-3',
    question: 'How do parents monitor student progress?',
    answer:
      'Parents scan a unique student QR code from their dashboard to securely link accounts. Once connected, parents see verified session attendance, total study hours, completed assignments, enrolled subjects, and teacher ratings—plus direct messaging.',
  },
  {
    id: 'faq-4',
    question: 'What tools do teachers get on YadaLearn?',
    answer:
      'Teachers manage live Stream video classrooms with screen sharing and chat, organize weekly schedules, review student submissions, post announcements, and use the Aoede Teacher Co-Pilot for discussion prompts, grading rubrics, and lesson planning.',
  },
  {
    id: 'faq-5',
    question: 'What membership plans are available?',
    answer:
      'Families can start for free during onboarding or unlock unlimited access to all educators, priority scheduling, and premium materials with Monthly ($9.99/mo) or Annual ($4.99/mo billed annually, saving 50%) plans.',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: 'Monthly Plan',
    price: '$9.99',
    period: 'per month',
    badge: 'Flexible',
    features: [
      'Access to all Language & IGCSE tutors',
      '24/7 Aoede voice & text study buddy',
      'Parent QR linking & weekly progress tracking',
    ],
  },
  {
    name: 'Annual Plan',
    price: '$4.99',
    period: 'per month · billed annually',
    badge: 'Save 50%',
    features: [
      'Everything in Monthly Plan',
      'Instant booking & priority classroom support',
      'Recorded grammar & exam-prep video library',
    ],
  },
];
