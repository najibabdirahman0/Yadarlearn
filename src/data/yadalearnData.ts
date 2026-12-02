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
  lottiePath: string;
  scaleClass?: string;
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
  avatarBg: string;
  shirtColor: string;
  hairColor: string;
  skinTone: string;
  accentColor: string;
}

export interface StoryChapter {
  id: string;
  tag: string;
  title: string;
  body: string;
  bgColor: string;
  accentColor: string;
  textColor: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQBlockGroup {
  id: string;
  title: string;
  faqs: FAQItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  tag: string;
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
      'Ditch dry flashcards—level up fluency in 11 languages with real tutors & 24/7 Aoede voice convos.',
    primaryColor: '#fdcb40',
    secondaryColor: '#fff2b7',
    curtainBg: '#2668fd',
    curtainFan1: '#fd4401',
    curtainFan2: '#fff2b7',
    cardBg: '#fd4401',
    cardTitleColor: '#fff2b7',
    nextTitle: 'IGCSE Prep',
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
      'Lock in for exam season. Crush tricky past papers and tough STEM or humanities topics with real mentors.',
    primaryColor: '#00b351',
    secondaryColor: '#a7eb98',
    curtainBg: '#005c00',
    curtainFan1: '#00b351',
    curtainFan2: '#a7eb98',
    cardBg: '#005c00',
    cardTitleColor: '#a7eb98',
    nextTitle: 'Aoede AI',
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
      'Your literal AI study bestie. Talk it out hands-free anytime with Socratic hints and zero awkwardness.',
    primaryColor: '#f780d4',
    secondaryColor: '#f5cbff',
    curtainBg: '#6b3088',
    curtainFan1: '#f780d4',
    curtainFan2: '#f5cbff',
    cardBg: '#6b3088',
    cardTitleColor: '#f5cbff',
    nextTitle: 'Family Hub',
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
      'Keep parents in the loop via instant QR scans while teachers cook up lesson plans with Aoede Co-Pilot.',
    primaryColor: '#2cd1d0',
    secondaryColor: '#b9ecea',
    curtainBg: '#ae0c36',
    curtainFan1: '#2cd1d0',
    curtainFan2: '#b9ecea',
    cardBg: '#ae0c36',
    cardTitleColor: '#b9ecea',
    nextTitle: 'Languages',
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

/* Exact 4-card reference palette + exact website 0Program1-icons pure-vector Lotties */
export const PILLAR_CARDS: PillarCard[] = [
  {
    id: 'live-classes',
    title: 'Live 1-on-1 Video Classes',
    description:
      'Certified tutors join you in crisp HD video with screen sharing and focused personal attention instead of boring pre-recorded lectures.',
    bgColor: '#fdcb40',
    titleColor: '#fd4401',
    textColor: '#000000',
    iconKey: 'video',
    lottiePath: '/assets/lottie/0Program1/0Program1-icons/01.json',
    scaleClass: 'svg-scale-up-15',
  },
  {
    id: 'aoede-buddy',
    title: 'Aoede Voice Study Buddy',
    description:
      'Our AI voice companion streams real time spoken practice, walks through tricky problems step by step, and saves your study notes.',
    bgColor: '#2668fd',
    titleColor: '#fdcb40',
    textColor: '#ffffff',
    iconKey: 'aoede',
    lottiePath: '/assets/lottie/0Program1/0Program1-icons/02.json',
    scaleClass: 'svg-scale-up-15',
  },
  {
    id: 'languages-igcse',
    title: '11 Languages · 10 IGCSEs',
    description:
      'Choose your focus from eleven global languages or ten core IGCSE exam subjects ranging from Spanish fluency to Physics and Computer Science.',
    bgColor: '#ffffff',
    titleColor: '#fd4401',
    textColor: '#000000',
    iconKey: 'subjects',
    lottiePath: '/assets/lottie/0Program1/0Program1-icons/03.json',
    scaleClass: 'svg-scale-up-25',
  },
  {
    id: 'parent-teacher',
    title: 'Parent & Teacher Hub',
    description:
      'Parents scan one quick QR code to view verified attendance and session ratings while educators use Aoede CoPilot tools for lesson prep.',
    bgColor: '#fd4401',
    titleColor: '#fff2b7',
    textColor: '#ffffff',
    iconKey: 'hub',
    lottiePath: '/assets/lottie/0Program1/0Program1-icons/04.json',
    scaleClass: 'svg-scale-up-15',
  },
];

export const GETTING_STARTED_STEPS = [
  {
    id: 'step-1',
    title: 'Pick Your Role & Vibe',
    description:
      'Join as a student, educator, or parent and personalize your subjects across eleven world languages or ten IGCSE tracks.',
  },
  {
    id: 'step-2',
    title: 'Match & Book in Seconds',
    description:
      'Browse certified tutors by subject, open hours, and student ratings to lock in your live video session without delay.',
  },
  {
    id: 'step-3',
    title: 'Stack Wins Together',
    description:
      'Step into live HD video rooms, practice speaking daily with Aoede, and keep parents updated automatically through QR linking.',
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
    rateRange: '$25 to $35 hr',
    experienceYears: 8,
    bio: 'Leads natural Spanish and English speaking sessions focused on building everyday conversation confidence.',
    avatarBg: '#eef9f8',
    shirtColor: '#fd4401',
    hairColor: '#2668fd',
    skinTone: '#f780d4',
    accentColor: '#fdcb40',
  },
  {
    id: 'tutor-john',
    name: 'John Peterson',
    role: 'IGCSE STEM Specialist',
    subjects: ['Mathematics', 'Physics', 'Computer Science'],
    languages: ['English', 'French'],
    rating: 4.9,
    sessionsCompleted: 203,
    rateRange: '$30 to $42 hr',
    experienceYears: 11,
    bio: 'Guides learners through past exam questions and step by step problem solving in mathematics and physics.',
    avatarBg: '#fff2b7',
    shirtColor: '#2668fd',
    hairColor: '#005c00',
    skinTone: '#fdcb40',
    accentColor: '#00cfc6',
  },
  {
    id: 'tutor-wei',
    name: 'Li Wei',
    role: 'Mandarin and Sciences Tutor',
    subjects: ['Mandarin', 'Chemistry', 'Biology'],
    languages: ['Mandarin', 'English'],
    rating: 5.0,
    sessionsCompleted: 124,
    rateRange: '$28 to $38 hr',
    experienceYears: 7,
    bio: 'Turns Mandarin pronunciation and IGCSE chemistry reactions into memorable visual lessons.',
    avatarBg: '#f5cbff',
    shirtColor: '#00b351',
    hairColor: '#111111',
    skinTone: '#ffcccd',
    accentColor: '#2668fd',
  },
  {
    id: 'tutor-amina',
    name: 'Amina Hassan',
    role: 'Humanities and Economics Lead',
    subjects: ['Economics', 'Business', 'Geography', 'Arabic'],
    languages: ['Arabic', 'English', 'French'],
    rating: 4.8,
    sessionsCompleted: 98,
    rateRange: '$26 to $36 hr',
    experienceYears: 9,
    bio: 'Coaches structured IGCSE essay writing and fluent bilingual Arabic and English communication.',
    avatarBg: '#cff2f1',
    shirtColor: '#6b3088',
    hairColor: '#fd4401',
    skinTone: '#fdcb40',
    accentColor: '#f780d4',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'chapter-why',
    tag: 'The Origin',
    title: 'Why We Created YadaLearn',
    body: 'Too many students struggle with rigid schedules, crowded classrooms, and expensive private coaching that leaves families guessing about real progress. YadaLearn started with a simple idea to turn every live lesson into a lasting treasure that feels welcoming, personal, and genuinely fun.',
    bgColor: '#ffffff',
    accentColor: '#fd4401',
    textColor: '#111111',
  },
  {
    id: 'chapter-how',
    tag: 'Live Plus Voice',
    title: 'Human Tutors Paired With Aoede',
    body: 'Inside one unified web platform, students meet certified educators in live high definition video rooms across eleven world languages and ten core IGCSE subjects. Between live classes, our Aoede voice companion offers spoken guidance around the clock while equipping teachers with smart planning tools.',
    bgColor: '#2668fd',
    accentColor: '#fdcb40',
    textColor: '#ffffff',
  },
  {
    id: 'chapter-family',
    tag: 'Connected Families',
    title: 'Transparent Progress For Parents',
    body: 'Learning works best when families stay connected without friction. Parents can scan a single QR code to link with their student profile, track completed classes and total study hours, and message tutors directly whenever support is needed.',
    bgColor: '#fff2b7',
    accentColor: '#005c00',
    textColor: '#111111',
  },
];

export const FAQ_BLOCKS: FAQBlockGroup[] = [
  {
    id: 'live-classes',
    title: 'Live Classes & Subjects',
    faqs: [
      {
        id: 'faq-1',
        question: 'What languages and IGCSE subjects can I actually learn on YadaLearn?',
        answer:
          'You get access to 11 global languages (English, Spanish, French, German, Italian, Portuguese, Mandarin, Japanese, Korean, Arabic, Hindi) plus 10 core IGCSE subjects (Mathematics, Physics, Chemistry, Biology, English, History, Geography, Economics, Business, Computer Science). Mix both if that’s your grind.',
      },
      {
        id: 'faq-2',
        question: 'How do 1-on-1 live video lessons work?',
        answer:
          'Inside your student hub you pick a certified tutor, lock a time slot that fits your schedule, and jump into our built-in HD Stream classroom with screen sharing, interactive whiteboard notes, and instant chat.',
      },
    ],
  },
  {
    id: 'aoede-ai',
    title: 'Aoede 24/7 AI Study Buddy',
    faqs: [
      {
        id: 'faq-3',
        question: 'What makes Aoede different from a normal chatbot?',
        answer:
          'Aoede runs real-time voice dialogue so you can literally talk through problems hands-free, interrupt mid-sentence to ask wait-what questions, and get Socratic hints tailored to your upcoming homework instead of dry wall-of-text replies.',
      },
      {
        id: 'faq-4',
        question: 'Can tutors use Aoede too?',
        answer:
          'Yep—educators get the Aoede Teacher Co-Pilot right in their dashboard to spin up custom discussion prompts, grading rubrics, and past-paper drills in seconds.',
      },
    ],
  },
  {
    id: 'parents-billing',
    title: 'Parent QR & Memberships',
    faqs: [
      {
        id: 'faq-5',
        question: 'How does the Parent QR code linking work?',
        answer:
          'No complicated setups. Parents scan the unique QR code on their student’s profile to securely sync up—showing verified live class attendance, total study hours, active subjects, and tutor ratings in real time.',
      },
      {
        id: 'faq-6',
        question: 'What membership plans do you offer?',
        answer:
          'Start for free during onboarding or upgrade anytime to Monthly ($9.99/mo) or Annual ($4.99/mo billed annually—save 50%) for unlimited tutor matching, priority booking, and 24/7 Aoede voice mentoring.',
      },
    ],
  },
];

export const FAQ_ITEMS: FAQItem[] = FAQ_BLOCKS.flatMap((b) => b.faqs);

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'I jumped two grade boundaries in IGCSE Physics in six weeks. Working through past exam papers with my tutor live and reviewing formulas with Aoede late at night helped me walk into finals feeling calm.',
    author: 'Maya K.',
    role: 'IGCSE Student in London',
    tag: 'IGCSE Physics & Math',
  },
  {
    id: 'test-2',
    quote:
      'Having the Parent QR link means I never need to wonder whether my son attended his Spanish class. I see completed lessons, study hours, and tutor feedback right away.',
    author: 'David & Nora R.',
    role: 'Parents in Singapore',
    tag: 'Parent QR Hub',
  },
  {
    id: 'test-3',
    quote:
      'As an online language coach, having live Stream video rooms, scheduling, and the Aoede lesson assistant in one workspace lets me focus completely on helping students speak with confidence.',
    author: 'Maria Garcia',
    role: 'Certified Language Tutor',
    tag: 'Educator Workspace',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: 'Monthly Plan',
    price: '$9.99',
    period: 'per month with flexible cancellation',
    badge: 'Flexible Access',
    features: [
      'Full tutor matching across eleven languages and ten IGCSE subjects',
      'Around the clock Aoede spoken and written practice',
      'Instant Parent QR linking and verified progress tracking',
    ],
  },
  {
    name: 'Annual Plan',
    price: '$4.99',
    period: 'per month billed yearly',
    badge: 'Best Value',
    features: [
      'Every benefit inside the Monthly Plan included',
      'Priority live classroom booking and full lesson recaps',
      'Complete IGCSE past paper and conversation drill library',
    ],
  },
];
