import avatarAmina from '../assets/images/avatar_student_amina_1797847979788.jpg';
import avatarMateo from '../assets/images/avatar_student_mateo_1797847977945.jpg';
import avatarKenji from '../assets/images/avatar_student_kenji_1797847979285.jpg';

export type FeatureId =
  | 'video'
  | 'ai-speaking'
  | 'grammar'
  | 'vocabulary'
  | 'reading'
  | 'battle';

export interface FeatureItem {
  id: FeatureId;
  index: string;
  title: string;
  description: string;
  highlight: string;
  metric: string;
  previewPrompt: string;
  previewSample: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'video',
    index: '01',
    title: 'Video Lessons',
    description:
      'Learn English with structured and engaging video lessons taught through real workplace and travel scenarios.',
    highlight: '400+ HD lessons with interactive subtitles',
    metric: '12 min avg. session',
    previewPrompt: 'Lesson 14 · Business Meetings',
    previewSample:
      '"Could we circle back to the Q4 timeline after we confirm the budget?" — tap any phrase to hear natural connected speech and slow breakdown.',
  },
  {
    id: 'ai-speaking',
    index: '02',
    title: 'AI Speaking',
    description:
      'Practice real-life conversations with an AI assistant that adapts to your pace and gives instant pronunciation feedback.',
    highlight: 'Voice dialogue with live coaching notes',
    metric: '94% fluency clarity',
    previewPrompt: 'Scenario · Job Interview Prep',
    previewSample:
      'You: "I have worked on backend APIs for three years."  Tip: Stress "worked" and "three years" for a more confident executive cadence.',
  },
  {
    id: 'grammar',
    index: '03',
    title: 'Grammar Practice',
    description:
      'Improve your grammar through interactive exercises that explain why an answer works instead of memorizing rigid rules.',
    highlight: 'Instant rule explanations on every item',
    metric: '1,200+ drills',
    previewPrompt: 'Quick Check · Conditionals',
    previewSample:
      '"If I ___ more time yesterday, I would have reviewed the slides."  Correct answer: had had (Third Conditional for unreal past).',
  },
  {
    id: 'vocabulary',
    index: '04',
    title: 'Vocabulary Builder',
    description:
      'Expand your vocabulary with smart learning techniques powered by spaced repetition and real sentence context.',
    highlight: 'Context-first cards with audio cues',
    metric: '4,800+ curated words',
    previewPrompt: 'Word of the Day · articulate',
    previewSample:
      'adj. /ɑːˈtɪk.jə.lət/ — able to express ideas clearly and fluently. "She gave an articulate summary of the product roadmap."',
  },
  {
    id: 'reading',
    index: '05',
    title: 'Reading & Listening',
    description:
      'Develop your comprehension skills with practical exercises drawn from articles, podcasts, and authentic dialogues.',
    highlight: 'Graded CEFR passages A1 through C1',
    metric: '260+ audio stories',
    previewPrompt: 'Audio Digest · Remote Work Trends',
    previewSample:
      'Listen at 0.8x, 1.0x, or 1.25x speed with synced transcript highlights and 4 quick comprehension questions.',
  },
  {
    id: 'battle',
    index: '06',
    title: 'English Battle',
    description:
      'Challenge other learners and test your English knowledge in fast, friendly 90-second head-to-head vocabulary rounds.',
    highlight: 'Live league matches by skill level',
    metric: '1,400+ daily matches',
    previewPrompt: 'Match Preview · B2 Rapid Round',
    previewSample:
      '5 synonym prompts, 90 seconds on the clock. Beat your personal best to advance into the Sapphire League.',
  },
];

export interface StepItem {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Create Your Account',
    description:
      'Sign up in under a minute with your email and set a comfortable daily study goal that fits your schedule.',
    detail: 'Free starter plan · No credit card required',
  },
  {
    number: '02',
    title: 'Choose Your English Level',
    description:
      'Pick your current CEFR stage or take our quick 3-minute placement check so every lesson matches your ability.',
    detail: 'A1 Beginner through C1 Advanced',
  },
  {
    number: '03',
    title: 'Learn, Practice, and Improve',
    description:
      'Watch short lessons, speak with AI, reinforce vocabulary, and watch your fluency dashboard grow each day.',
    detail: 'Real-time progress tracking & daily streaks',
  },
];

export interface LevelInfo {
  code: string;
  label: string;
  focus: string;
  weeklyHours: string;
}

export const CEFR_LEVELS: LevelInfo[] = [
  {
    code: 'A1',
    label: 'Beginner',
    focus: 'Everyday greetings, core verbs, and simple sentence structure.',
    weeklyHours: '2 hrs/wk',
  },
  {
    code: 'A2',
    label: 'Elementary',
    focus: 'Travel conversations, shopping, and past/future descriptions.',
    weeklyHours: '2.5 hrs/wk',
  },
  {
    code: 'B1',
    label: 'Intermediate',
    focus: 'Clear workplace updates, opinions, and natural story narration.',
    weeklyHours: '3 hrs/wk',
  },
  {
    code: 'B2',
    label: 'Upper Int.',
    focus: 'Fluent discussions, presentation skills, and nuanced reading.',
    weeklyHours: '3.5 hrs/wk',
  },
  {
    code: 'C1',
    label: 'Advanced',
    focus: 'Executive writing, subtle idioms, and rapid native listening.',
    weeklyHours: '4 hrs/wk',
  },
];

export type TimeframeKey = 'week' | 'month' | 'all';
export type TrackKey = 'everyday' | 'business' | 'ielts';

export interface WeeklyDataPoint {
  day: string;
  minutes: number;
  exercises: number;
}

export interface DashboardSnapshot {
  label: string;
  overallProgress: number;
  streakDays: number;
  totalHours: string;
  wordsMastered: number;
  avgAccuracy: number;
  skills: {
    grammar: number;
    vocabulary: number;
    speaking: number;
    reading: number;
  };
  activity: WeeklyDataPoint[];
}

export const DASHBOARD_DATA: Record<TrackKey, Record<TimeframeKey, DashboardSnapshot>> = {
  everyday: {
    week: {
      label: 'Everyday Fluency',
      overallProgress: 74,
      streakDays: 18,
      totalHours: '6.5h',
      wordsMastered: 1240,
      avgAccuracy: 91,
      skills: {
        grammar: 78,
        vocabulary: 84,
        speaking: 66,
        reading: 72,
      },
      activity: [
        { day: 'Mon', minutes: 35, exercises: 14 },
        { day: 'Tue', minutes: 48, exercises: 19 },
        { day: 'Wed', minutes: 28, exercises: 11 },
        { day: 'Thu', minutes: 62, exercises: 24 },
        { day: 'Fri', minutes: 45, exercises: 17 },
        { day: 'Sat', minutes: 74, exercises: 29 },
        { day: 'Sun', minutes: 52, exercises: 21 },
      ],
    },
    month: {
      label: 'Everyday Fluency',
      overallProgress: 79,
      streakDays: 18,
      totalHours: '26.4h',
      wordsMastered: 1420,
      avgAccuracy: 92,
      skills: {
        grammar: 82,
        vocabulary: 87,
        speaking: 71,
        reading: 76,
      },
      activity: [
        { day: 'Wk 1', minutes: 210, exercises: 82 },
        { day: 'Wk 2', minutes: 248, exercises: 96 },
        { day: 'Wk 3', minutes: 290, exercises: 112 },
        { day: 'Wk 4', minutes: 344, exercises: 135 },
      ],
    },
    all: {
      label: 'Everyday Fluency',
      overallProgress: 84,
      streakDays: 18,
      totalHours: '112h',
      wordsMastered: 2680,
      avgAccuracy: 94,
      skills: {
        grammar: 86,
        vocabulary: 91,
        speaking: 78,
        reading: 82,
      },
      activity: [
        { day: 'Jul', minutes: 390, exercises: 140 },
        { day: 'Aug', minutes: 510, exercises: 188 },
        { day: 'Sep', minutes: 620, exercises: 230 },
        { day: 'Oct', minutes: 710, exercises: 264 },
        { day: 'Nov', minutes: 845, exercises: 318 },
        { day: 'Dec', minutes: 960, exercises: 356 },
      ],
    },
  },
  business: {
    week: {
      label: 'Business English',
      overallProgress: 68,
      streakDays: 14,
      totalHours: '5.2h',
      wordsMastered: 890,
      avgAccuracy: 89,
      skills: {
        grammar: 74,
        vocabulary: 79,
        speaking: 61,
        reading: 76,
      },
      activity: [
        { day: 'Mon', minutes: 42, exercises: 16 },
        { day: 'Tue', minutes: 30, exercises: 12 },
        { day: 'Wed', minutes: 55, exercises: 21 },
        { day: 'Thu', minutes: 44, exercises: 17 },
        { day: 'Fri', minutes: 60, exercises: 23 },
        { day: 'Sat', minutes: 32, exercises: 10 },
        { day: 'Sun', minutes: 48, exercises: 18 },
      ],
    },
    month: {
      label: 'Business English',
      overallProgress: 72,
      streakDays: 14,
      totalHours: '21.8h',
      wordsMastered: 1040,
      avgAccuracy: 90,
      skills: {
        grammar: 77,
        vocabulary: 83,
        speaking: 66,
        reading: 79,
      },
      activity: [
        { day: 'Wk 1', minutes: 185, exercises: 68 },
        { day: 'Wk 2', minutes: 220, exercises: 85 },
        { day: 'Wk 3', minutes: 264, exercises: 101 },
        { day: 'Wk 4', minutes: 311, exercises: 117 },
      ],
    },
    all: {
      label: 'Business English',
      overallProgress: 77,
      streakDays: 14,
      totalHours: '88h',
      wordsMastered: 1960,
      avgAccuracy: 93,
      skills: {
        grammar: 82,
        vocabulary: 88,
        speaking: 72,
        reading: 84,
      },
      activity: [
        { day: 'Jul', minutes: 310, exercises: 110 },
        { day: 'Aug', minutes: 425, exercises: 156 },
        { day: 'Sep', minutes: 540, exercises: 204 },
        { day: 'Oct', minutes: 630, exercises: 242 },
        { day: 'Nov', minutes: 745, exercises: 280 },
        { day: 'Dec', minutes: 880, exercises: 326 },
      ],
    },
  },
  ielts: {
    week: {
      label: 'IELTS Prep',
      overallProgress: 81,
      streakDays: 24,
      totalHours: '8.1h',
      wordsMastered: 1640,
      avgAccuracy: 94,
      skills: {
        grammar: 85,
        vocabulary: 89,
        speaking: 74,
        reading: 86,
      },
      activity: [
        { day: 'Mon', minutes: 58, exercises: 22 },
        { day: 'Tue', minutes: 64, exercises: 25 },
        { day: 'Wed', minutes: 52, exercises: 20 },
        { day: 'Thu', minutes: 78, exercises: 31 },
        { day: 'Fri', minutes: 66, exercises: 26 },
        { day: 'Sat', minutes: 92, exercises: 35 },
        { day: 'Sun', minutes: 75, exercises: 28 },
      ],
    },
    month: {
      label: 'IELTS Prep',
      overallProgress: 86,
      streakDays: 24,
      totalHours: '32.6h',
      wordsMastered: 1890,
      avgAccuracy: 95,
      skills: {
        grammar: 88,
        vocabulary: 91,
        speaking: 79,
        reading: 89,
      },
      activity: [
        { day: 'Wk 1', minutes: 260, exercises: 98 },
        { day: 'Wk 2', minutes: 315, exercises: 120 },
        { day: 'Wk 3', minutes: 360, exercises: 138 },
        { day: 'Wk 4', minutes: 485, exercises: 187 },
      ],
    },
    all: {
      label: 'IELTS Prep',
      overallProgress: 91,
      streakDays: 24,
      totalHours: '146h',
      wordsMastered: 3420,
      avgAccuracy: 96,
      skills: {
        grammar: 92,
        vocabulary: 94,
        speaking: 85,
        reading: 93,
      },
      activity: [
        { day: 'Jul', minutes: 540, exercises: 205 },
        { day: 'Aug', minutes: 690, exercises: 268 },
        { day: 'Sep', minutes: 810, exercises: 310 },
        { day: 'Oct', minutes: 920, exercises: 355 },
        { day: 'Nov', minutes: 1050, exercises: 404 },
        { day: 'Dec', minutes: 1180, exercises: 448 },
      ],
    },
  },
};

export interface CourseModule {
  id: string;
  title: string;
  type: string;
  duration: string;
  defaultDone: boolean;
}

export const TRACK_MODULES: Record<TrackKey, CourseModule[]> = {
  everyday: [
    { id: 'ev-1', title: 'Natural Small Talk & Openers', type: 'Video Lesson', duration: '11 min', defaultDone: true },
    { id: 'ev-2', title: 'Ordering & Handling Changes', type: 'AI Speaking', duration: '8 min', defaultDone: true },
    { id: 'ev-3', title: 'Past Simple vs Present Perfect', type: 'Grammar Lab', duration: '14 min', defaultDone: true },
    { id: 'ev-4', title: 'Idioms for Everyday Conversations', type: 'Vocabulary', duration: '9 min', defaultDone: false },
  ],
  business: [
    { id: 'bu-1', title: 'Leading Focused Stand-Up Calls', type: 'Video Lesson', duration: '15 min', defaultDone: true },
    { id: 'bu-2', title: 'Negotiating Deadlines Politely', type: 'AI Speaking', duration: '12 min', defaultDone: true },
    { id: 'bu-3', title: 'Concise Executive Email Writing', type: 'Grammar Lab', duration: '16 min', defaultDone: false },
    { id: 'bu-4', title: 'Quarterly Metrics Briefing', type: 'Listening', duration: '13 min', defaultDone: false },
  ],
  ielts: [
    { id: 'ie-1', title: 'Speaking Part 2 Story Structure', type: 'Video Lesson', duration: '18 min', defaultDone: true },
    { id: 'ie-2', title: 'Mock Examiner Q&A Round', type: 'AI Speaking', duration: '14 min', defaultDone: true },
    { id: 'ie-3', title: 'Cohesion & Linking Words Band 8', type: 'Grammar Lab', duration: '16 min', defaultDone: true },
    { id: 'ie-4', title: 'Academic Reading Skimming Drill', type: 'Reading', duration: '20 min', defaultDone: false },
  ],
};

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export const STATS: StatItem[] = [
  {
    value: 10000,
    suffix: '+',
    label: 'Active Learners',
    sublabel: 'Practicing daily across 45+ countries',
  },
  {
    value: 400,
    suffix: '+',
    label: 'Video Lessons',
    sublabel: 'Structured across CEFR levels A1 to C1',
  },
  {
    value: 50000,
    suffix: '+',
    label: 'Completed Exercises',
    sublabel: 'Grammar, vocabulary, and listening drills',
  },
  {
    value: 95,
    suffix: '%',
    label: 'Learning Satisfaction',
    sublabel: 'Reported after 30 days of steady practice',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  level: string;
  avatar: string;
  rating: number;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'amina',
    name: 'Amina Karimova',
    role: 'Software Engineer',
    level: 'B1 → C1',
    avatar: avatarAmina,
    rating: 5,
    quote:
      'I used to freeze during stand-ups with our international team. After ten weeks of daily AI Speaking sessions, I led our entire sprint demo in English without notes.',
  },
  {
    id: 'mateo',
    name: 'Mateo Rojas',
    role: 'Product Designer',
    level: 'A2 → B2',
    avatar: avatarMateo,
    rating: 5,
    quote:
      'The lessons feel calm, focused, and genuinely practical. Seeing my vocabulary retention and speaking clarity climb week by week kept me consistent for six months straight.',
  },
  {
    id: 'kenji',
    name: 'Kenji Takahashi',
    role: 'Data Analyst',
    level: 'B1 → B2',
    avatar: avatarKenji,
    rating: 5,
    quote:
      'Grammar exercises finally make sense because Englify shows the nuance right inside real sentences. The English Battle rounds also make reviewing idioms surprisingly fun.',
  },
];

export interface PricingPlan {
  id: 'free' | 'pro' | 'premium';
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  cta: string;
  popular?: boolean;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'FREE',
    tagline: 'Build a steady daily habit at your own pace.',
    monthlyPrice: 0,
    annualPrice: 0,
    cta: 'Start Free',
    features: [
      'Basic lessons',
      'Limited vocabulary exercises',
      'Basic grammar practice',
    ],
  },
  {
    id: 'pro',
    name: 'PRO',
    tagline: 'Everything most learners need to reach fluency faster.',
    monthlyPrice: 14,
    annualPrice: 11,
    cta: 'Start PRO Trial',
    popular: true,
    features: [
      'All video lessons',
      'Unlimited vocabulary',
      'Advanced grammar',
      'AI Speaking',
      'Reading and Listening',
    ],
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    tagline: 'Personalized coaching and deep analytics for ambitious goals.',
    monthlyPrice: 29,
    annualPrice: 23,
    cta: 'Choose Premium',
    features: [
      'Everything in PRO',
      'Advanced AI conversations',
      'Personalized learning recommendations',
      'Detailed progress analytics',
      'Exclusive learning content',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is Englify?',
    answer:
      'Englify is a modern English learning platform that combines structured video lessons, AI speaking conversations, interactive grammar practice, spaced-repetition vocabulary, and live progress analytics in one calm, focused workspace.',
  },
  {
    question: 'Is Englify suitable for beginners?',
    answer:
      'Yes. You can begin at A1 Beginner with foundational vocabulary, clear visual grammar guides, and slow-paced audio dialogues. Every track adapts automatically as your confidence and comprehension grow through C1 Advanced.',
  },
  {
    question: 'Can I practice speaking with AI?',
    answer:
      'Absolutely. Our AI Speaking coach lets you role-play everyday scenarios, job interviews, travel check-ins, and business meetings whenever you have a few spare minutes—complete with instant phrasing tips and pronunciation feedback.',
  },
  {
    question: 'How much time should I study daily?',
    answer:
      'Most Englify learners see measurable speaking and vocabulary progress with just 15 to 20 minutes per day. Consistency matters more than marathon sessions, which is why our dashboard centers on sustainable daily streaks.',
  },
  {
    question: 'Can I track my progress?',
    answer:
      'Yes. Every completed lesson, exercise, and speaking session updates your personal dashboard across Grammar, Vocabulary, Speaking, and Reading, alongside weekly activity charts, accuracy trends, and earned achievement badges.',
  },
];
