import { TAIBAH_ASSETS } from './assets';
import type { AppDownloadSectionData } from '../shared/AppDownloadSection';
import type { FinalCtaSectionData } from '../shared/FinalCtaSection';
import type { MobileAppDesignSectionData } from '../shared/MobileAppDesignSection';
import type { ProjectInformationHighlightItem, ProjectInformationSectionData } from '../shared/ProjectInformationSection';
import type { PersonaSectionData } from '../shared/PersonaSection';
import type { ScopeOverviewSectionData } from '../shared/ScopeOverviewSection';
import type { FeaturesListItem, FeaturesSectionData } from '../shared/FeaturesSection';
import type { MeetSectionData } from '../shared/MeetSection';

// MeetSection
export const meetTags: string[] = ['Mobile App', 'Islamic App', 'Dubai', '2023'];

export const meetSectionData: MeetSectionData = {
  sectionClassName: 'taibah-green-gradient taibah-section-blend relative overflow-hidden px-4 pb-8 pt-8 sm:px-10 sm:pb-10 sm:pt-10 lg:pb-12',
  gridClassName: 'relative z-0 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16',
  mockupFirst: true,
  decoration: {
    src: TAIBAH_ASSETS.logo,
    className: 'pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[22rem] w-auto -translate-x-1/2 -translate-y-1/2 opacity-[0.1]',
  },
  mockup: {
    src: TAIBAH_ASSETS.meetMockup,
    alt: 'Taibah AI Explore screen with Quran and Hadith cards, next to the Home feed screen',
    wrapperClassName: 'relative z-[1] mx-auto w-full max-w-sm lg:mx-0 lg:max-w-xl',
    glow: 'radial-gradient(circle at 25% 25%, rgba(47, 174, 78, 0.35), transparent 55%), radial-gradient(circle at 70% 75%, rgba(245, 158, 11, 0.25), transparent 55%)',
    cropWrapperClassName: 'relative h-[380px] w-full overflow-hidden sm:h-[480px]',
    imgClassName: 'taibah-mockup-fade h-full w-full object-cover object-top',
  },
  copyWrapperClassName: 'max-w-2xl',
  copy: {
    eyebrow: {
      text: 'CASE STUDY · ISLAMIC EDUCATION APP',
      icon: 'BookOpen',
      className: 'flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[var(--taibah-muted)]',
      iconClassName: 'h-4 w-4 text-[var(--taibah-border)]',
    },
    heading: {
      prefix: 'Meet',
      accent: 'Taibah AI',
      className: 'mt-4 font-righteous text-4xl leading-[1.05] text-[var(--taibah-heading)] sm:text-5xl',
      accentClassName: 'text-[var(--taibah-primary)]',
    },
    underlineClassName: 'mt-3 block h-1 w-14 rounded-full bg-[var(--taibah-primary)]',
    lead: {
      text: 'Your AI-powered companion for learning, exploring, and practicing Islam.',
      className: 'mt-6 text-lg font-semibold leading-relaxed text-[var(--taibah-primary)]',
    },
    paragraphsClassName: 'mt-5 space-y-4 text-[var(--taibah-text)]',
    paragraphs: [
      'Taibah AI is a comprehensive Islamic learning platform designed to help Muslims strengthen their faith through authentic Islamic resources and modern technology.',
      'The app brings together the Holy Quran, trusted Hadith collections, AI-powered Islamic search, daily reminders, Islamic books, scholar profiles, and community discussions in one intuitive experience.',
      'Users can explore Quranic verses with translations, study authentic Hadith, calculate Zakat, discover Islamic knowledge through AI, and engage with a global Muslim community—all within a clean, user-friendly interface.',
    ],
  },
  secondRow: {
    wrapperClassName: 'relative z-0 mt-16 grid items-center gap-12 lg:mt-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16',
    decoration: {
      src: TAIBAH_ASSETS.logo,
      className:
        'pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[22rem] w-auto -translate-x-1/2 -translate-y-1/2 scale-x-[-1] opacity-[0.1]',
    },
    copyWrapperClassName: 'max-w-2xl',
    heading: {
      className: 'font-righteous text-3xl leading-[1.2] text-[var(--taibah-heading)] sm:text-4xl',
      parts: [
        { text: 'An Islamic AI app to explore ', className: '' },
        { text: 'Quran', className: 'text-[var(--taibah-primary)]' },
        { text: ', ', className: '' },
        { text: 'Hadith', className: 'text-[var(--taibah-primary)]' },
        { text: ', and ', className: '' },
        { text: 'receive', className: 'text-[var(--taibah-primary)]' },
        { text: ' spiritual guidance anytime.', className: '' },
      ],
    },
    paragraphsClassName: 'mt-5 space-y-4 text-[var(--taibah-text)]',
    paragraphs: [
      '**Taibah AI** is an intelligent Islamic app that brings faith, knowledge, and technology together in one peaceful experience. It allows users to explore Quranic verses, listen to Hadith, and seek guidance from trusted scholars through AI-powered conversations. The app features personalized recommendations, daily reminders, and authentic Islamic insights to help users strengthen their spiritual journey.',
      'With a modern interface and soothing visuals, Taibah AI creates a calm environment for learning, reflection, and connection with faith anytime, anywhere.',
    ],
    credit: {
      avatarSrc: TAIBAH_ASSETS.alenaAvatar,
      avatarAlt: 'Alena Riaz',
      avatarClassName: 'h-12 w-12 shrink-0 rounded-full object-cover',
      wrapperClassName: 'mt-8 flex items-center gap-3',
      name: 'Alena Riaz',
      nameClassName: 'font-bold text-[var(--taibah-heading)]',
      role: 'Islamic App',
      roleClassName: 'text-sm text-[var(--taibah-muted)]',
    },
    tags: {
      items: meetTags,
      wrapperClassName: 'mt-5 flex flex-wrap gap-2',
      itemClassName:
        'rounded-full border border-[var(--taibah-border)] bg-[var(--taibah-bg-green)] px-4 py-1.5 text-sm font-medium text-[var(--taibah-text)]',
    },
    mockup: {
      src: TAIBAH_ASSETS.meetMockup2,
      alt: "Taibah AI Explore screen with Quran and Hadith categories, and today's Quranic verse",
      wrapperClassName: 'relative z-[1] mx-auto w-full max-w-xs lg:mx-0 lg:ml-auto lg:max-w-sm',
      glow: 'radial-gradient(circle at 30% 20%, rgba(47, 174, 78, 0.35), transparent 55%), radial-gradient(circle at 75% 70%, rgba(245, 158, 11, 0.25), transparent 55%)',
      cropWrapperClassName: 'relative h-[480px] w-full overflow-hidden sm:h-[580px]',
      imgClassName: 'taibah-mockup-fade h-full w-full object-cover object-top',
      motionDelay: 0.2,
    },
  },
};

// ProductOverviewSection
export const productOverviewMetrics: (
  | { type: 'count'; value: number; suffix: string; label: string }
  | { type: 'text'; value: string; label: string }
)[] = [
  { type: 'count', value: 50, suffix: '+', label: 'Islamic Resources' },
  { type: 'text', value: 'AI-Powered', label: 'Islamic Assistant' },
  { type: 'text', value: 'All-in-One', label: 'Islamic Learning Platform' },
];
export const productOverviewScopeTags: { label: string; highlighted: boolean }[] = [
  { label: 'Product Strategy', highlighted: true },
  { label: 'UX Research', highlighted: false },
  { label: 'Competitive Analysis', highlighted: false },
  { label: 'User Persona', highlighted: false },
  { label: 'Information Architecture', highlighted: false },
  { label: 'User Flow', highlighted: false },
  { label: 'Wireframes', highlighted: false },
  { label: 'Design System', highlighted: true },
  { label: 'Mobile App UI', highlighted: true },
  { label: 'Prototype', highlighted: false },
  { label: 'Developer Handoff', highlighted: false },
  { label: 'Usability Testing', highlighted: false },
];

export const scopeOverviewSectionData: ScopeOverviewSectionData = {
  reverseOrder: true,
  sectionClassName: 'taibah-green-gradient taibah-section-blend relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24',
  badgeClassName:
    'inline-flex items-center gap-2 rounded-full border border-[var(--taibah-border)] bg-white px-4 py-2 text-xs font-semibold tracking-[0.1em] shadow-sm',
  badgeDotClassName: 'h-1.5 w-1.5 rounded-full bg-[var(--taibah-primary)]',
  badgeNumberClassName: 'text-[var(--taibah-primary)]',
  badgeLabelClassName: 'text-[var(--taibah-accent)]',
  gridClassName: 'mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] lg:items-stretch lg:gap-16',
  heading: {
    line1: 'Reimagining',
    accent: 'Islamic Learning',
    suffix: ' with AI.',
    className: 'font-righteous text-4xl leading-[1.1] text-[var(--taibah-heading)] sm:text-5xl',
    accentClassName: 'text-[var(--taibah-primary)]',
  },
  body: {
    className: 'mt-6 space-y-4 text-base leading-relaxed text-[var(--taibah-text)] sm:text-lg',
    paragraphs: [
      'Designed with a **user-first approach**, Taibah AI empowers Muslims to explore authentic Islamic knowledge through an intelligent, all-in-one mobile experience. Users can read the Holy Quran, explore Hadith collections, ask questions using an **AI-powered Islamic assistant**, **calculate Zakat**, discover trusted Islamic scholars, and engage with a faith-based community—all within a single application. **Multi-language support**, personalized recommendations, and daily Islamic reminders make learning and **practicing Islam more accessible anytime**, anywhere.',
      '**Taibah AI** is a modern Islamic companion designed for Muslims of all ages seeking reliable guidance in their daily lives. It brings together Quran reading, Hadith exploration, AI-powered Islamic search, Zakat calculation, Islamic books, scholar biographies, community engagement, and daily reminders into one unified mobile platform, creating a comprehensive digital ecosystem for faith, learning, and connection.',
    ],
  },
  metrics: productOverviewMetrics,
  metricsGridClassName: 'mt-auto grid grid-cols-1 gap-4 pt-8 sm:grid-cols-3',
  metricCardClassName:
    'transform rounded-2xl border border-[var(--taibah-border)] bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl',
  metricValueClassName: 'text-2xl font-bold text-[var(--taibah-primary)] sm:text-3xl',
  metricLabelClassName: 'mt-1 inline-block border-b-2 border-[var(--taibah-primary)] pb-1 text-sm font-semibold text-[var(--taibah-heading)]',
  scopeCardClassName: 'flex h-full flex-col rounded-[1.5rem] border border-[var(--taibah-border)] bg-white p-6 shadow-xl sm:p-8',
  scopeLabelClassName: 'text-xs font-bold tracking-[0.15em] text-[var(--taibah-primary)]',
  disciplinesBadgeClassName: 'rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-[var(--taibah-text)]',
  scopeCopy: 'End-to-End Product Design — From Research to Developer Handoff',
  scopeCopyClassName: 'mt-3 text-sm text-[var(--taibah-text)]',
  scopeTags: productOverviewScopeTags,
  scopeTagGridClassName: 'mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2',
  scopeTagBaseClassName: 'inline-flex items-start gap-1.5 rounded-full border px-4 py-3.5 text-sm font-medium',
  scopeTagHighlightedClassName: 'border-[var(--taibah-primary)]/40 text-[var(--taibah-primary)]',
  scopeTagDefaultClassName: 'border-[var(--taibah-border)] text-[var(--taibah-text)]',
  scopeDotClassName: 'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--taibah-primary)]',
  footerBorderClassName: 'mt-auto flex items-center justify-between border-t border-[var(--taibah-border)] pt-4',
  footerLabelClassName: 'flex items-center gap-2 text-sm font-bold text-[var(--taibah-heading)]',
  footerIconBgClassName: 'flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--taibah-primary)]',
  footerMetaClassName: 'text-xs text-[var(--taibah-muted)]',
};

// FeaturesSection
export const featuresSectionFeatures: FeaturesListItem[] = [
  { icon: 'Bot', title: 'AI Islamic Assistant', description: 'Ask questions and get trusted Islamic guidance.' },
  { icon: 'BookOpen', title: 'Holy Quran', description: 'Read the Quran with translations and audio.' },
  { icon: 'Library', title: 'Hadith Library', description: 'Explore authentic Hadith with easy navigation.' },
  { icon: 'Users', title: 'Community Feed', description: 'Share knowledge and connect with Muslims.' },
  { icon: 'Search', title: 'Smart Search', description: 'Search Quran, Hadith, and Islamic topics instantly.' },
  { icon: 'Calculator', title: 'Zakat Calculator', description: 'Calculate your Zakat quickly and accurately.' },
  { icon: 'GraduationCap', title: 'Books & Scholars', description: 'Discover Islamic books and renowned scholars.' },
  { icon: 'Bell', title: 'Daily Reminders', description: 'Receive daily verses, Hadith, and notifications.' },
  { icon: 'Crown', title: 'Premium Features', description: 'Unlock AI tools and exclusive Islamic content.' },
];

export const featuresSectionData: FeaturesSectionData = {
  sectionClassName: 'relative overflow-hidden bg-white px-4 py-16 sm:px-10 sm:py-20 lg:py-24',
  header: {
    eyebrowWrapperClassName:
      'inline-flex items-center gap-2 rounded-full border border-[var(--taibah-border)] bg-white px-4 py-2 text-xs font-semibold tracking-[0.1em] shadow-sm',
    eyebrowParts: [
      { text: '02 — ', className: 'text-[var(--taibah-primary)]' },
      { text: 'APP FEATURES', className: 'text-[var(--taibah-accent)]' },
    ],
    heading: {
      className: 'mt-4 font-righteous text-5xl leading-[1.1] sm:text-6xl lg:text-7xl',
      parts: [
        { text: '9 Features.', className: 'text-[var(--taibah-heading)]' },
        { text: ' One App.', className: 'text-[var(--taibah-primary)]' },
      ],
    },
    subtitle: {
      text: 'Everything a Muslim needs for daily faith and learning — beautifully packaged in a single, cohesive experience.',
      className: 'mt-4 max-w-2xl text-base text-[var(--taibah-text)] sm:text-lg',
    },
  },
  bodyVariant: 'mockup-list',
  mockupList: {
    wrapperClassName: 'relative z-0 mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16',
    glow: 'radial-gradient(circle, rgba(47, 174, 78, 0.25), transparent 60%), radial-gradient(circle at 60% 60%, rgba(245, 158, 11, 0.18), transparent 60%)',
    mockup: {
      src: TAIBAH_ASSETS.featuresMockupFlow,
      alt: 'Taibah AI screens showing the home feed, profile, Hadith library, subscription tiers, Explore, and create-post flows',
      wrapperClassName: 'relative z-0 mx-auto w-full max-w-lg lg:mx-0',
      glow:
        'radial-gradient(circle at 30% 20%, rgba(47, 174, 78, 0.35), transparent 55%), radial-gradient(circle at 75% 70%, rgba(245, 158, 11, 0.25), transparent 55%)',
      imgClassName: 'taibah-mockup-fade w-full',
    },
    logoSrc: TAIBAH_ASSETS.logo,
    logoClassName: 'mb-2 h-16 w-auto self-start',
    listWrapperClassName: 'flex flex-col gap-3',
    itemClassName:
      'flex transform items-center gap-4 rounded-full border border-[var(--taibah-border)] bg-white py-2.5 pl-2.5 pr-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl',
    iconWrapClassName: 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--taibah-primary)] text-white',
    titleClassName: 'text-base font-bold text-[var(--taibah-heading)]',
    descriptionClassName: 'text-sm text-[var(--taibah-muted)]',
    items: featuresSectionFeatures,
  },
};

// IslamicCompanionSection
export const islamicCompanionRowOne: { icon: string; label: string }[] = [
  { icon: TAIBAH_ASSETS.icons.aiAssistant, label: 'AI Islamic Assistant' },
  { icon: TAIBAH_ASSETS.icons.holyQuran, label: 'Holy Quran' },
  { icon: TAIBAH_ASSETS.icons.hadithLibrary, label: 'Hadith Library' },
  { icon: TAIBAH_ASSETS.icons.smartSearch, label: 'Smart Islamic Search' },
  { icon: TAIBAH_ASSETS.icons.multiLanguage, label: 'Multi-Language Support' },
];
export const islamicCompanionRowTwo: { icon: string; label: string }[] = [
  { icon: TAIBAH_ASSETS.icons.communityFeed, label: 'Community Feed' },
  { icon: TAIBAH_ASSETS.icons.islamicScholars, label: 'Islamic Scholars' },
  { icon: TAIBAH_ASSETS.icons.booksAndPdfs, label: 'Books & PDFs' },
  { icon: TAIBAH_ASSETS.icons.zakatCalculator, label: 'Zakat Calculator' },
  { icon: TAIBAH_ASSETS.icons.premiumMembership, label: 'Premium Membership' },
];

// CompanionOverviewSection
export const companionOverviewTags: string[] = ['Mobile App', 'Islamic Learning', 'AI Assistant', 'Quran & Hadith'];

// ProjectInformationSection
export const projectInformationHighlights: ProjectInformationHighlightItem[] = [
  {
    icon: 'Bot',
    title: 'AI Islamic Assistant',
    description: 'Get instant answers to Islamic questions with AI-powered guidance based on trusted Islamic knowledge.',
    link: 'Smart Guidance',
    iconWrapClassName:
      'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-105 bg-[var(--taibah-bg-green)] text-[var(--taibah-primary)]',
    linkClassName: 'mt-auto text-sm font-semibold text-[var(--taibah-primary)]',
  },
  {
    icon: 'BookOpen',
    title: 'Authentic Islamic Resources',
    description: 'Explore the Holy Quran, authentic Hadith, Islamic books, and scholar insights in one place.',
    link: 'Trusted Sources',
    iconWrapClassName:
      'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-105 bg-[var(--taibah-bg-green)] text-[var(--taibah-primary)]',
    linkClassName: 'mt-auto text-sm font-semibold text-[var(--taibah-primary)]',
  },
  {
    icon: 'ShieldCheck',
    title: 'Secure & Personalized',
    description: 'Enjoy a secure experience with multilingual support, saved history, bookmarks, and personalized learning.',
    link: 'Private & Secure',
    iconWrapClassName:
      'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-105 bg-[var(--taibah-bg-gold)] text-amber-600',
    linkClassName: 'mt-auto text-sm font-semibold text-amber-600',
  },
];
export const projectInformationAttributes: { label: string; value: string }[] = [
  { label: 'Project', value: 'Taibah AI — Intelligent Islamic Learning Platform' },
  { label: 'Industry', value: 'Islamic Technology · Artificial Intelligence · Education' },
  { label: 'Platform', value: 'iOS & Android' },
  { label: 'Product Type', value: 'AI-Powered Islamic Knowledge & Community Platform' },
  { label: 'Target Users', value: 'Global Muslim Community, Students & Lifelong Learners' },
  { label: 'Duration', value: '12 Weeks' },
  { label: 'Role', value: 'Lead Product Designer (UX/UI)' },
  { label: 'Tools', value: 'Figma, FigJam, Adobe Illustrator, Photoshop' },
  { label: 'Team', value: 'UX/UI Designer, Product Manager, AI Engineers, Mobile Developers, Backend Developers, QA Engineer' },
];

export const projectInformationSectionData: ProjectInformationSectionData = {
  sectionClassName: 'taibah-hero-bg taibah-blend-top relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24',
  headerRowClassName: 'flex flex-wrap items-center justify-between gap-4',
  heading: {
    prefix: 'Project ',
    accent: 'Information',
    className: 'font-righteous text-3xl leading-[1.1] text-[var(--taibah-heading)] sm:text-4xl',
    accentClassName: 'text-[var(--taibah-primary)]',
  },
  subtitle: { text: 'Taibah AI — UX/UI Case Study · 2024', className: 'mt-1 text-sm text-[var(--taibah-muted)]' },
  status: {
    text: 'Completed',
    className: 'flex items-center gap-2 text-sm font-semibold text-[var(--taibah-text)]',
    dotClassName: 'h-2 w-2 rounded-full bg-emerald-500',
  },
  cardClassName:
    'rounded-[1.5rem] border border-[var(--taibah-border)] bg-gradient-to-br from-white via-white to-[var(--taibah-bg-green)] p-6 shadow-xl sm:p-10',
  attributes: projectInformationAttributes,
  dlClassName: 'mt-8 divide-y divide-[var(--taibah-border)] border-t border-[var(--taibah-border)]',
  rowClassName: 'group grid grid-cols-1 gap-1 rounded-xl py-4 transition-colors duration-300 hover:bg-white sm:grid-cols-[200px_1fr] sm:gap-4 sm:px-3 sm:py-5',
  dtClassName:
    'border-l-2 pl-3 text-sm font-semibold tracking-wide text-[var(--taibah-primary)] [border-image:linear-gradient(to_bottom,var(--taibah-primary),var(--taibah-accent))_1]',
  ddClassName: 'text-base font-bold text-[var(--taibah-heading)] sm:pl-0',
  mockup: {
    src: TAIBAH_ASSETS.projectInformationMockup,
    alt: 'Taibah AI My Profile, Home feed, and Search Database screens',
    wrapperClassName: 'relative mx-auto mt-16 w-full max-w-3xl lg:mt-24',
    imgClassName: 'taibah-mockup-fade w-full',
    glow:
      'radial-gradient(circle at 30% 30%, rgba(47, 174, 78, 0.3), transparent 55%), radial-gradient(circle at 70% 70%, rgba(245, 158, 11, 0.2), transparent 55%)',
  },
  highlights: {
    items: projectInformationHighlights,
    gridClassName: 'mt-8 grid gap-5 sm:grid-cols-3 lg:mt-4',
    cardClassName:
      'group flex transform flex-col gap-3 rounded-2xl border border-[var(--taibah-border)] bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl',
    titleClassName: 'text-base font-bold text-[var(--taibah-heading)]',
    descriptionClassName: 'text-sm leading-relaxed text-[var(--taibah-muted)]',
  },
};

// ResearchProcessSection
export const researchProcessSteps: string[] = ['Discovery', 'Research', 'Ideation', 'Design', 'Testing', 'Launch'];
export const researchProcessStats: { eyebrow: string; title: string; description: string }[] = [
  {
    eyebrow: 'USER RESEARCH',
    title: '35+ User Interviews',
    description:
      'Conducted interviews with Muslims, students, and daily learners to understand their challenges in accessing authentic Islamic knowledge and digital learning tools.',
  },
  {
    eyebrow: 'USER PERSONAS',
    title: '4 User Personas',
    description:
      'Created personas representing students, professionals, families, and lifelong learners to guide product decisions and feature prioritization.',
  },
  {
    eyebrow: 'COMPETITIVE ANALYSIS',
    title: '12 Apps Reviewed',
    description: 'Analyzed leading Islamic apps to identify strengths, usability gaps, and opportunities for a more unified AI-powered experience.',
  },
  {
    eyebrow: 'USER JOURNEY',
    title: '8 Key User Flows',
    description:
      'Mapped essential journeys including onboarding, AI search, Quran reading, Hadith exploration, Zakat calculation, and community engagement.',
  },
  {
    eyebrow: 'INFORMATION ARCHITECTURE',
    title: '6 Core Modules',
    description: 'Structured navigation around AI Search, Quran, Hadith, Community, Islamic Resources, and Profile for quick and intuitive access.',
  },
  {
    eyebrow: 'WIREFRAMING',
    title: '140+ Screens',
    description:
      'Designed low- and high-fidelity wireframes covering onboarding, AI interactions, Islamic content, subscriptions, settings, and community features.',
  },
];

// PersonaSection
export const personaInsightCards: {
  label: string;
  items: string[];
  cardClass: string;
  labelClass: string;
  dotClass: string;
}[] = [
  {
    label: 'BEHAVIORS',
    items: [
      'Reads the Quran and Hadith regularly',
      'Uses AI to ask Islamic questions',
      'Saves favorite verses and Hadith',
      'Receives daily Islamic reminders',
      'Explores scholars and Islamic resources',
    ],
    cardClass: 'bg-blue-50',
    labelClass: 'text-blue-600',
    dotClass: 'bg-blue-500',
  },
  {
    label: 'PAIN POINTS',
    items: [
      'Difficulty finding authentic Islamic answers',
      'Information scattered across multiple apps',
      'Limited access to trusted Islamic resources',
      'Language barriers when learning Islam',
      'Inconsistent daily learning and worship habits',
    ],
    cardClass: 'bg-rose-50',
    labelClass: 'text-rose-600',
    dotClass: 'bg-rose-500',
  },
  {
    label: 'GOALS',
    items: [
      'Learn Islam from trusted sources',
      'Read the Quran and Hadith daily',
      'Get quick AI-powered Islamic guidance',
      'Strengthen daily worship and knowledge',
      'Stay spiritually connected every day',
    ],
    cardClass: 'bg-emerald-50',
    labelClass: 'text-emerald-600',
    dotClass: 'bg-emerald-500',
  },
  {
    label: 'NEEDS',
    items: [
      'Trusted AI-powered Islamic assistant',
      'Easy access to Quran and Hadith',
      'Fast search across Islamic content',
      'Personalized reminders and bookmarks',
      'Simple, multilingual user experience',
    ],
    cardClass: 'bg-violet-50',
    labelClass: 'text-violet-600',
    dotClass: 'bg-violet-500',
  },
];

export const personaSectionData: PersonaSectionData = {
  sectionClassName: 'taibah-hero-bg taibah-blend-top relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24',
  decoration: {
    logos: [
      { src: TAIBAH_ASSETS.logo, className: 'absolute -left-12 top-1/2 h-[26rem] w-auto -translate-y-1/2 opacity-[0.06]' },
      { src: TAIBAH_ASSETS.logo, className: 'absolute -right-8 bottom-0 h-[18rem] w-auto scale-x-[-1] opacity-[0.06]' },
    ],
    wordmark: {
      text: 'Taibah Ai',
      className:
        'absolute right-0 top-4 rotate-[-14deg] whitespace-nowrap font-righteous text-[7rem] text-[var(--taibah-primary)] opacity-[0.07] sm:text-[9rem]',
    },
  },
  badge: {
    text: 'USER RESEARCH',
    className:
      'inline-flex items-center rounded-full bg-[var(--taibah-bg-green)] px-4 py-2 text-xs font-bold tracking-[0.15em] text-[var(--taibah-primary)]',
  },
  heading: {
    prefix: 'Primary ',
    accent: 'User Persona',
    className: 'mt-4 font-righteous text-4xl leading-[1.1] text-[var(--taibah-heading)] sm:text-5xl',
    accentClassName: 'text-[var(--taibah-primary)]',
  },
  description: {
    text: 'Meet the core user of Taibah AI—a Muslim seeking authentic Islamic knowledge, daily spiritual guidance, and a simple way to learn, practice, and stay connected with their faith.',
    className: 'mt-3 max-w-xl text-base text-[var(--taibah-muted)] sm:text-lg',
  },
  avatar: {
    type: 'initials',
    text: 'OD',
    className:
      'flex aspect-square w-full max-w-[280px] items-center justify-center rounded-full border-4 border-[var(--taibah-primary)] bg-[var(--taibah-bg-green)] text-6xl font-bold text-[var(--taibah-primary)]',
  },
  name: {
    prefix: 'Oumar Diaby ',
    accent: 'Owner',
    className: 'mt-4 text-lg font-bold text-[var(--taibah-heading)]',
    accentClassName: 'text-[var(--taibah-primary)]',
  },
  bio: 'Faith and technology guided every decision. Taibah AI exists to make authentic Islamic knowledge simple, trustworthy, and accessible to Muslims everywhere.',
  bioClassName: 'mt-2 text-sm text-[var(--taibah-text)]',
  itemTextClassName: 'text-[var(--taibah-text)]',
  insightCards: personaInsightCards,
};

// AppDownloadSection
export const appDownloadStoreUrl = 'https://apps.apple.com/cz/app/taibah-ai/id6730127413';
export const appDownloadPlayUrl = 'https://play.google.com/store/apps/details?id=com.taibahai&pcampaignid=web_share';

export const appDownloadSectionData: AppDownloadSectionData = {
  layout: 'with-mockup',
  sectionClassName: 'taibah-hero-bg relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24',
  decoration: {
    text: 'Taibah Ai',
    className:
      'pointer-events-none absolute -left-10 bottom-0 -z-0 hidden rotate-[10deg] whitespace-nowrap font-righteous text-[6rem] text-[var(--taibah-primary)] opacity-[0.06] sm:text-[7rem] lg:block',
  },
  containerClassName:
    'relative z-[1] mx-auto grid max-w-[1800px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16',
  copyClassName: '',
  badge: {
    text: 'GET THE APP',
    className:
      'inline-flex items-center gap-2 rounded-full border border-[var(--taibah-border)] bg-white px-4 py-2 text-xs font-semibold tracking-[0.15em] text-[var(--taibah-primary)] shadow-sm',
  },
  heading: {
    prefix: 'Take ',
    accent: 'Taibah AI',
    suffix: ' With You',
    className: 'mt-5 font-righteous text-4xl leading-[1.1] text-[var(--taibah-heading)] sm:text-5xl',
    accentClassName: 'text-[var(--taibah-primary)]',
  },
  description: {
    text: 'Access the Quran, Hadith, and AI-powered Islamic guidance anywhere. Download the app on iOS or Android and start your journey today.',
    className: 'mt-4 max-w-md text-base leading-relaxed text-[var(--taibah-text)] sm:text-lg',
  },
  storeBadges: {
    productName: 'Taibah AI',
    appStoreUrl: appDownloadStoreUrl,
    googlePlayUrl: appDownloadPlayUrl,
    className: 'mt-8 flex flex-wrap items-center gap-4',
  },
  mockup: {
    src: TAIBAH_ASSETS.exploreMockup,
    alt: "Taibah AI Explore screen with Quran, Hadiths, Today's Verse, and Today's Hadith cards",
    wrapperClassName: 'relative mx-auto w-full max-w-xs lg:max-w-sm',
    cropWrapperClassName: 'relative h-[380px] w-full overflow-hidden sm:h-[480px]',
    imgClassName: 'taibah-mockup-fade h-full w-full object-cover object-top',
    glow:
      'radial-gradient(circle at 30% 30%, rgba(47, 174, 78, 0.4), transparent 55%), radial-gradient(circle at 70% 70%, rgba(245, 158, 11, 0.28), transparent 55%)',
  },
};

// FinalCtaSection
export const finalCtaSectionData: FinalCtaSectionData = {
  primaryColorVar: 'var(--taibah-primary)',
  lines: [
    { text: 'Have a Project To Discuss', className: 'font-righteous text-lg text-white sm:text-xl' },
    { text: "We're Ready!", className: 'mt-2 font-righteous text-4xl leading-tight text-white sm:text-5xl' },
  ],
};

// MobileAppDesignSection
export const mobileAppDesignSectionData: MobileAppDesignSectionData = {
  heading: {
    prefix: 'Mobile App ',
    accent: 'Design',
    className: 'font-righteous text-4xl leading-[1.1] text-[var(--taibah-heading)] sm:text-5xl',
    accentClassName: 'text-[var(--taibah-primary)]',
  },
  mockupSrc: TAIBAH_ASSETS.mobileAppDesignMockup,
  mockupAlt:
    'Gallery of Taibah AI mobile app screens covering onboarding, sign up, home feed, comments, create post, subscription, language selection, profile, and search',
  decoration: {
    glows: [
      {
        className: 'pointer-events-none absolute -left-32 top-1/2 -z-0 h-[36rem] w-[36rem] -translate-y-1/2 opacity-70 blur-3xl',
        background: 'radial-gradient(circle, rgba(47, 174, 78, 0.22), transparent 65%)',
      },
      {
        className: 'pointer-events-none absolute -right-32 top-1/2 -z-0 h-[36rem] w-[36rem] -translate-y-1/2 opacity-70 blur-3xl',
        background: 'radial-gradient(circle, rgba(245, 158, 11, 0.18), transparent 65%)',
      },
    ],
    watermarkLogo: {
      src: TAIBAH_ASSETS.logo,
      className: 'pointer-events-none absolute right-8 top-1/2 -z-0 hidden h-[26rem] w-auto -translate-y-1/2 opacity-[0.05] lg:block xl:right-24',
    },
    wordmark: {
      text: 'Taibah Ai',
      className:
        'pointer-events-none absolute -right-10 bottom-8 -z-0 hidden rotate-[-14deg] whitespace-nowrap font-righteous text-[6rem] text-[var(--taibah-primary)] opacity-[0.06] sm:text-[7rem] lg:block',
    },
  },
};
