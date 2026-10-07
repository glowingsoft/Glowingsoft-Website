import { Globe, Lock, type LucideIcon, Zap } from 'lucide-react';
import type { AppDownloadSectionData } from '../shared/AppDownloadSection';
import type { FinalCtaSectionData } from '../shared/FinalCtaSection';
import type { MobileAppDesignSectionData } from '../shared/MobileAppDesignSection';
import type { ProjectInformationSectionData } from '../shared/ProjectInformationSection';
import type { PersonaSectionData } from '../shared/PersonaSection';
import type { ScopeOverviewSectionData } from '../shared/ScopeOverviewSection';
import type { FeaturesGridItem, FeaturesSectionData } from '../shared/FeaturesSection';
import type { MeetSectionData } from '../shared/MeetSection';
import { TPLUS_ASSETS } from './assets';

// MeetSection
export const meetFeatureBadges: { icon: 'Lock' | 'Zap' | 'PieChart'; line1: string; line2: string; offsetClassName: string }[] = [
  { icon: 'Lock', line1: 'Bank', line2: 'Grade Security', offsetClassName: 'lg:-mt-10 lg:ml-0' },
  { icon: 'Zap', line1: 'Real', line2: 'Time Processing', offsetClassName: 'lg:ml-8' },
  { icon: 'PieChart', line1: 'Advanced', line2: 'Analytics', offsetClassName: 'lg:ml-16' },
];

export const meetSectionData: MeetSectionData = {
  sectionClassName: 'tplus-section-blend relative overflow-hidden px-4 pb-8 pt-8 sm:px-10 sm:pb-10 sm:pt-10 lg:pb-12',
  sectionStyle: {
    backgroundImage: `url(${TPLUS_ASSETS.meetBackground})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  },
  gridClassName: 'grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)] lg:items-stretch lg:gap-10',
  copyWrapperClassName: 'max-w-md',
  copy: {
    eyebrow: {
      text: 'CASE STUDY · FINTECH',
      icon: 'Landmark',
      className: 'flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[var(--tplus-muted)]',
      iconClassName: 'h-4 w-4 text-[var(--tplus-border)]',
    },
    heading: {
      prefix: 'Meet',
      accent: 'T-PLUS',
      className: 'mt-4 font-righteous text-4xl leading-[1.05] text-[var(--tplus-heading)] sm:text-5xl',
      accentClassName: 'text-[var(--tplus-primary)]',
    },
    underlineClassName: 'mt-3 block h-1 w-14 rounded-full bg-[var(--tplus-primary)]',
    lead: {
      text: 'A smarter way to manage your finances—designed for speed, security, and simplicity.',
      className: 'mt-6 text-lg font-semibold leading-relaxed text-[var(--tplus-heading)]',
    },
    paragraphsClassName: 'mt-5 space-y-4 text-[var(--tplus-text)]',
    paragraphs: [
      'T-PLUS is a modern digital banking application that helps users send money, pay bills, manage accounts, and track savings all from one intuitive platform.',
      'Built with a user-first approach, the app delivers a seamless banking experience through clean navigation, AI-powered assistance, real-time transactions, and enterprise-grade security.',
      'Whether checking balances or making instant payments, T-PLUS makes every financial interaction fast, effortless, and secure.',
    ],
  },
  middleColumn: {
    wrapperClassName: 'flex flex-row flex-wrap justify-center gap-4 lg:flex-col lg:items-start lg:justify-center lg:gap-9',
    badgeWrapperClassName:
      'flex w-60 transform items-center gap-3 rounded-2xl border border-[var(--tplus-border)] bg-white px-4 py-3 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl',
    iconWrapClassName: 'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--tplus-bg-blue)] text-[var(--tplus-primary)]',
    textClassName: 'text-sm font-bold leading-tight text-[var(--tplus-heading)]',
    items: meetFeatureBadges,
  },
  mockup: {
    src: TPLUS_ASSETS.meetMockup,
    alt: 'T-PLUS payment info and account dashboard shown on two overlapping phone screens',
    wrapperClassName: 'relative mx-auto w-full max-w-sm lg:ml-auto lg:mr-0 lg:max-w-xl',
    imgClassName: 'relative z-10 w-full',
  },
};

// ProductOverviewSection
export const productOverviewFeatures: { title: string; description: string }[] = [
  { title: 'Multiple Recipients', description: 'Send money to several people at the same time.' },
  { title: 'Secure Transactions', description: 'Advanced encryption to safeguard every movement.' },
  { title: 'Multiple Recipients', description: 'Send money to several people at the same time.' },
  { title: 'Scheduled Payments', description: 'Automate your bills to ensure timely settlements.' },
  { title: 'Bill Payments', description: 'Pay utilities and education fees directly from the app.' },
  { title: 'Money Transfers', description: 'Securely send funds to friends & family with a few taps.' },
  { title: 'Seamless Shopping', description: 'Integrated merchant services for a smooth checkout.' },
  { title: 'Free RTGS Transfers', description: 'Zero-cost, swift transfers within the SomBank network.' },
  { title: 'Global Top-Up', description: 'Refill your account using Visa or Mastercard worldwide.' },
];

// FeaturesSection
export const featuresSectionFeatures: FeaturesGridItem[] = [
  { icon: 'Zap', label: 'Instant Transfer', iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
  { icon: 'CreditCard', label: 'Card Management', iconBg: 'bg-slate-100', iconColor: 'text-slate-700' },
  { icon: 'QrCode', label: 'QR Payment', iconBg: 'bg-slate-100', iconColor: 'text-slate-900' },
  { icon: 'FileText', label: 'Bill Payment', iconBg: 'bg-gray-100', iconColor: 'text-gray-600' },
  { icon: 'BarChart3', label: 'Budget Tracker', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
  { icon: 'TrendingUp', label: 'Analytics', iconBg: 'bg-teal-100', iconColor: 'text-teal-600' },
  { icon: 'Lock', label: 'Biometric Login', iconBg: 'bg-purple-100', iconColor: 'text-purple-600' },
  { icon: 'ShieldAlert', label: 'Fraud Protection', iconBg: 'bg-red-100', iconColor: 'text-red-600' },
  { icon: 'Gift', label: 'Referral Rewards', iconBg: 'bg-orange-100', iconColor: 'text-orange-600' },
  { icon: 'Bell', label: 'Smart Alerts', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
  { icon: 'Wallet', label: 'Expense Tracking', iconBg: 'bg-green-100', iconColor: 'text-green-600' },
  { icon: 'CreditCard', label: 'Virtual Cards', iconBg: 'bg-indigo-100', iconColor: 'text-indigo-600' },
  { icon: 'Headphones', label: '24/7 Support', iconBg: 'bg-gray-100', iconColor: 'text-gray-600' },
  { icon: 'UserCheck', label: 'Profile & KYC', iconBg: 'bg-gray-100', iconColor: 'text-gray-600' },
  { icon: 'KeyRound', label: 'Security Center', iconBg: 'bg-yellow-100', iconColor: 'text-yellow-600' },
  { icon: 'Globe', label: "Int'l Transfers", iconBg: 'bg-sky-100', iconColor: 'text-sky-600' },
];
export const featuresSectionTags: string[] = ['Mobile App', 'Banking', 'Fintech', 'UI/UX Design'];

export const featuresSectionData: FeaturesSectionData = {
  sectionClassName: 'tplus-blue-gradient tplus-section-blend relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24',
  header: {
    eyebrowWrapperClassName: 'block text-xs font-bold tracking-[0.2em] text-[var(--tplus-primary)]',
    eyebrowParts: [{ text: 'SOMBANK FEATURES', className: '' }],
    heading: {
      className: 'mt-3 font-righteous text-5xl leading-[1.1] sm:text-6xl lg:text-7xl',
      parts: [
        { text: '16 Features.', className: 'text-[var(--tplus-heading)]' },
        { text: ' One App.', className: 'text-[var(--tplus-accent)]' },
      ],
    },
    subtitle: {
      text: 'Everything you need to manage your financial life — beautifully packaged in a single, cohesive experience built for the modern generation.',
      className: 'mt-4 max-w-2xl text-base text-[var(--tplus-text)] sm:text-lg',
    },
  },
  bodyVariant: 'grid',
  grid: {
    wrapperClassName: 'mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4',
    cardClassName:
      'transform rounded-2xl border border-[var(--tplus-border)] bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl',
    iconWrapBaseClassName: 'flex h-11 w-11 items-center justify-center rounded-xl',
    labelClassName: 'mt-3 text-sm font-bold text-[var(--tplus-heading)]',
    items: featuresSectionFeatures,
  },
  lowerBlock: {
    wrapperClassName: 'mt-16 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-16',
    heading: {
      className: 'font-righteous text-2xl leading-[1.3] text-[var(--tplus-heading)] sm:text-3xl',
      parts: [
        { text: 'A ', className: '' },
        { text: 'smart banking app', className: 'text-[var(--tplus-accent)]' },
        { text: ' that helps you manage money, make secure payments, and ', className: '' },
        { text: 'achieve your financial goals.', className: 'text-[var(--tplus-accent)]' },
      ],
    },
    paragraph: {
      text: 'A smart transit app that helps you plan routes, book rides, and travel with confidence. T-PLUS is an intelligent public transportation platform designed to make daily commuting faster, easier, and more reliable. The app allows users to discover nearby bus routes, track vehicles in real time, purchase digital tickets, and receive live arrival updates all from a simple, intuitive interface.',
      className: 'mt-5 text-base leading-relaxed text-[var(--tplus-text)] sm:text-lg',
    },
    tags: featuresSectionTags,
    tagClassName: 'rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-[var(--tplus-text)]',
    mockup: {
      src: TPLUS_ASSETS.featuresMockup,
      alt: 'T-PLUS account dashboard and customer type selection screens on two overlapping phones',
      wrapperClassName: 'relative mx-auto w-full max-w-lg',
      imgClassName: 'w-full',
    },
  },
};

// ProjectInformationSection
export const projectInformationAttributes: { label: string; value: string }[] = [
  { label: 'Project', value: 'SomBank Digital Banking App' },
  { label: 'Industry', value: 'FinTech + Digital Banking' },
  { label: 'Platform', value: 'iOS & Android' },
  { label: 'Product Type', value: 'Mobile Banking Application' },
  { label: 'Target Users', value: 'Individuals, Students, Professionals & Small Businesses' },
  { label: 'Duration', value: '10 Weeks' },
  { label: 'Role', value: 'Product Designer (UX/UI)' },
  { label: 'Tools', value: 'Figma, FigJam, Adobe Illustrator, Photoshop' },
  { label: 'Team', value: 'Product Designer, UX Researcher, Product Manager, Developers' },
];

export const projectInformationSectionData: ProjectInformationSectionData = {
  sectionClassName: 'tplus-blue-gradient relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24',
  headerRowClassName: 'flex items-center justify-between',
  heading: {
    prefix: 'Project ',
    accent: 'Information',
    className: 'font-righteous text-3xl leading-[1.1] text-[var(--tplus-heading)] sm:text-4xl',
    accentClassName: 'text-[var(--tplus-accent)]',
  },
  subtitle: { text: 'SomBank — UX/UI Case Study · 2024', className: 'mt-1 text-sm text-[var(--tplus-muted)]' },
  status: {
    text: 'Completed',
    className: 'flex items-center gap-2 text-sm font-semibold text-[var(--tplus-text)]',
    dotClassName: 'h-2 w-2 rounded-full bg-emerald-500',
  },
  attributes: projectInformationAttributes,
  dlClassName: 'mt-8 divide-y divide-[var(--tplus-border)] border-t border-[var(--tplus-border)]',
  rowClassName: 'grid grid-cols-1 gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-4 sm:py-5',
  dtClassName: 'border-l-2 border-[var(--tplus-border)] pl-3 text-sm text-[var(--tplus-muted)]',
  ddClassName: 'text-base font-semibold text-[var(--tplus-heading)] sm:pl-0',
};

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
    items: ['Uses mobile wallet daily', 'Sends money to family', 'Pays utility bills', 'Recharges mobile airtime', 'Checks balance frequently', 'Uses QR payments'],
    cardClass: 'bg-blue-50',
    labelClass: 'text-blue-600',
    dotClass: 'bg-blue-500',
  },
  {
    label: 'PAIN POINTS',
    items: ['Long banking queues', 'Slow transfers', 'Multiple payment apps', 'Limited financial visibility', 'Security concerns'],
    cardClass: 'bg-rose-50',
    labelClass: 'text-rose-600',
    dotClass: 'bg-rose-500',
  },
  {
    label: 'GOALS',
    items: ['One app for all payments', 'Fast money transfers', 'Secure digital wallet', 'Better financial management', 'Easy bill payments'],
    cardClass: 'bg-emerald-50',
    labelClass: 'text-emerald-600',
    dotClass: 'bg-emerald-500',
  },
  {
    label: 'NEEDS',
    items: ['Instant transfers', 'Real-time notifications', 'Secure authentication', 'Easy navigation', 'Reliable banking services'],
    cardClass: 'bg-violet-50',
    labelClass: 'text-violet-600',
    dotClass: 'bg-violet-500',
  },
];

export const personaSectionData: PersonaSectionData = {
  sectionClassName: 'relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24',
  decoration: {
    logos: [{ src: TPLUS_ASSETS.logo, className: 'absolute -right-8 bottom-0 h-[12rem] w-auto scale-x-[-1] opacity-[0.06]' }],
    wordmark: {
      text: 'T-PLUS',
      className:
        'absolute right-0 top-4 rotate-[-14deg] whitespace-nowrap font-righteous text-[7rem] text-[var(--tplus-primary)] opacity-[0.07] sm:text-[9rem]',
    },
  },
  badge: {
    text: 'USER RESEARCH',
    className:
      'inline-flex items-center gap-2 rounded-full bg-[var(--tplus-bg-blue)] px-4 py-2 text-xs font-bold tracking-[0.15em] text-[var(--tplus-accent)]',
  },
  heading: {
    prefix: 'Primary ',
    accent: 'User Persona',
    className: 'mt-4 font-righteous text-4xl leading-[1.1] text-[var(--tplus-heading)] sm:text-5xl',
    accentClassName: 'text-[var(--tplus-accent)]',
  },
  description: {
    text: 'Meet the heart of T-Plus — a modern digital citizen navigating everyday finance.',
    className: 'mt-3 max-w-xl text-base text-[var(--tplus-muted)] sm:text-lg',
  },
  avatar: { type: 'image', src: TPLUS_ASSETS.personaAvatar, alt: 'Hassan Yusuf, CTO', className: 'w-full max-w-[280px]' },
  name: {
    prefix: 'Hassan Yusuf ',
    accent: 'CTO',
    className: 'mt-4 text-lg font-bold text-[var(--tplus-heading)]',
    accentClassName: 'text-[var(--tplus-accent)]',
  },
  bio: 'Innovation is at the heart of SomBank. We continuously integrate cutting edge technology to enhance our digital banking services and provide secure, seamless experiences for our customers.',
  bioClassName: 'mt-2 text-sm text-[var(--tplus-text)]',
  itemTextClassName: 'text-[var(--tplus-text)]',
  insightCards: personaInsightCards,
};

// AppDownloadSection
export const appDownloadStoreUrl = 'https://apps.apple.com/us/app/t-plus/id1300716879';
export const appDownloadPlayUrl = 'https://play.google.com/store/search?q=Tplus&c=apps';

export const appDownloadSectionData: AppDownloadSectionData = {
  layout: 'with-mockup',
  sectionClassName: 'tplus-hero-bg relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24',
  decoration: {
    text: 'T-PLUS',
    className:
      'pointer-events-none absolute -left-10 bottom-0 -z-0 hidden rotate-[10deg] whitespace-nowrap font-righteous text-[6rem] text-[var(--tplus-primary)] opacity-[0.06] sm:text-[7rem] lg:block',
  },
  containerClassName:
    'relative z-[1] mx-auto grid max-w-[1800px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16',
  copyClassName: '',
  badge: {
    text: 'GET THE APP',
    className:
      'inline-flex items-center gap-2 rounded-full border border-[var(--tplus-border)] bg-white px-4 py-2 text-xs font-semibold tracking-[0.15em] text-[var(--tplus-primary)] shadow-sm',
  },
  heading: {
    prefix: 'Take ',
    accent: 'T-PLUS',
    suffix: ' With You',
    className: 'mt-5 font-righteous text-4xl leading-[1.1] text-[var(--tplus-heading)] sm:text-5xl',
    accentClassName: 'text-[var(--tplus-accent)]',
  },
  description: {
    text: 'Manage your money anywhere. Download the app on iOS or Android and get started in minutes.',
    className: 'mt-4 max-w-md text-base leading-relaxed text-[var(--tplus-text)] sm:text-lg',
  },
  storeBadges: {
    productName: 'T-PLUS',
    appStoreUrl: appDownloadStoreUrl,
    googlePlayUrl: appDownloadPlayUrl,
    className: 'mt-8 flex flex-wrap items-center gap-4',
  },
  mockup: {
    src: TPLUS_ASSETS.heroMockup,
    alt: 'T-PLUS mobile banking app showing account balance, quick access actions, and transaction history',
    wrapperClassName: 'relative mx-auto w-full max-w-xs lg:max-w-sm',
    cropWrapperClassName: 'relative h-[380px] w-full overflow-hidden sm:h-[480px]',
    imgClassName: 'tplus-mockup-fade h-full w-full object-cover object-top',
    glow: 'radial-gradient(circle at 30% 30%, rgba(47, 128, 255, 0.4), transparent 55%), radial-gradient(circle at 70% 70%, rgba(30, 46, 139, 0.2), transparent 55%)',
  },
};

// ReimaginingBankingSection
export const reimaginingBankingMetrics: (
  | { type: 'count'; value: number; suffix: string; label: string }
  | { type: 'text'; value: string; label: string }
)[] = [
  { type: 'count', value: 12, suffix: '+', label: 'Fintech Products' },
  { type: 'text', value: 'Bank-Level', label: 'Fintech Products' },
  { type: 'text', value: 'Global', label: 'Technology Partner' },
];
export const reimaginingBankingScopeTags: { label: string; highlighted: boolean }[] = [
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
  sectionClassName: 'tplus-pink-gradient tplus-section-blend relative overflow-hidden px-4 py-16 sm:px-10 sm:py-20 lg:py-24',
  badgeClassName:
    'inline-flex items-center gap-2 rounded-full border border-[var(--tplus-border)] bg-white px-4 py-2 text-xs font-semibold tracking-[0.1em] shadow-sm',
  badgeDotClassName: 'h-1.5 w-1.5 rounded-full bg-[var(--tplus-primary)]',
  badgeNumberClassName: 'text-[var(--tplus-primary)]',
  badgeLabelClassName: 'text-[var(--tplus-accent)]',
  gridClassName: 'mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-stretch lg:gap-16',
  heading: {
    line1: 'Reimagining',
    accent: 'Digital Banking',
    suffix: ' for Everyone',
    suffixAccent: '.',
    className: 'font-righteous text-4xl leading-[1.1] text-[var(--tplus-heading)] sm:text-5xl',
    accentClassName: 'text-[var(--tplus-accent)]',
  },
  body: {
    className: 'mt-6 space-y-4 text-base leading-relaxed text-[var(--tplus-text)] sm:text-lg',
    paragraphs: [
      'Designed with a **user-first approach**, SomBank empowers customers to **send money instantly**, manage multiple accounts, pay bills, monitor spending, and control their **debit or virtual cards** all from a single app. **Real-time transaction updates**, **AI-powered financial insights**, and **enterprise-grade security** help users stay in control of their finances anytime, anywhere.',
      'The product focuses on creating a **seamless banking experience** through clean design, **simplified user flows**, and advanced security features that build trust while reducing complexity.',
      '**SomBank** is a modern digital banking platform built for people who expect banking to be **fast, secure, and effortless**. It combines **everyday banking**, **smart money management**, and **digital payments** into one intuitive mobile experience.',
    ],
  },
  metrics: reimaginingBankingMetrics,
  metricsGridClassName: 'mt-auto grid grid-cols-3 gap-4 pt-8',
  metricCardClassName:
    'transform rounded-2xl border border-[var(--tplus-border)] bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl',
  metricValueClassName: 'text-2xl font-bold text-[var(--tplus-accent)] sm:text-3xl',
  metricLabelClassName: 'mt-1 inline-block border-b-2 border-[var(--tplus-accent)] pb-1 text-sm font-semibold text-[var(--tplus-heading)]',
  scopeCardClassName: 'flex h-full flex-col rounded-[1.5rem] border border-[var(--tplus-border)] bg-white p-6 shadow-xl sm:p-8',
  scopeLabelClassName: 'text-xs font-bold tracking-[0.15em] text-[var(--tplus-primary)]',
  disciplinesBadgeClassName: 'rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-[var(--tplus-text)]',
  scopeCopy: 'Full-cycle product design — from discovery to developer handoff.',
  scopeCopyClassName: 'mt-3 text-sm text-[var(--tplus-text)]',
  scopeTags: reimaginingBankingScopeTags,
  scopeTagGridClassName: 'mt-6 grid grid-cols-2 gap-3',
  scopeTagBaseClassName: 'inline-flex items-center gap-1.5 rounded-full border px-4 py-3.5 text-sm font-medium',
  scopeTagHighlightedClassName: 'border-[var(--tplus-accent)]/40 text-[var(--tplus-accent)]',
  scopeTagDefaultClassName: 'border-[var(--tplus-border)] text-[var(--tplus-text)]',
  scopeDotClassName: 'h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tplus-accent)]',
  footerBorderClassName: 'mt-auto flex items-center justify-between border-t border-[var(--tplus-border)] pt-4',
  footerLabelClassName: 'flex items-center gap-2 text-sm font-bold text-[var(--tplus-heading)]',
  footerIconBgClassName: 'flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--tplus-accent)]',
  footerMetaClassName: 'text-xs text-[var(--tplus-muted)]',
};

// ApplicationShowcaseSection
export const applicationShowcaseCards: {
  icon: LucideIcon;
  title: string;
  description: string;
  metricValue: number;
  metricSuffix: string;
}[] = [
  {
    icon: Zap,
    title: 'Instant Transfer',
    description: 'Money moves in under a second with our proprietary payment rail infrastructure.',
    metricValue: 0.3,
    metricSuffix: 's avg',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Send to 150+ countries with low FX rates and absolutely zero hidden fees.',
    metricValue: 150,
    metricSuffix: '+ countries',
  },
  {
    icon: Lock,
    title: 'Bank-grade Security',
    description: 'End-to-end encryption, biometric auth, and real-time fraud detection with every transaction.',
    metricValue: 256,
    metricSuffix: '-bit AES',
  },
];

// AppNavigationFlowSection
export const appNavigationMainFlow: string[] = ['Get Started', 'Login / Register', 'OTP Verification'];
export const appNavigationBranches: { label: string; items: string[] }[] = [
  { label: 'FINANCE', items: ['Wallet', 'Balance', 'Send Money', 'Receive Money', 'Bank Transfer'] },
  { label: 'PAYMENTS', items: ['QR Payment', 'Mobile Recharge', 'Bill Payment', 'Utility Bills', 'Merchant Payment'] },
  { label: 'ACCOUNT', items: ['Transaction History', 'Savings', 'Rewards', 'Notifications', 'Profile', 'Settings', 'Support'] },
];

// DesignSystemSection
export const designSystemProcessSteps: string[] = ['Discovery', 'Research', 'Ideation', 'Design', 'Testing', 'Launch'];
export const designSystemResearchDetails: { label: string; statValue: number; statSuffix: string; description: string }[] = [
  {
    label: 'USER RESEARCH',
    statValue: 48,
    statSuffix: ' interviews',
    description: 'In-depth sessions with target users aged 20-35 revealed core pain points: slow transfers, complex navigation, and lack of transparency.',
  },
  {
    label: 'PERSONA MAPS',
    statValue: 3,
    statSuffix: ' archetypes',
    description: 'Young Professional · Freelancer · Student. Each with distinct goals, behaviors, and frustrations mapped to feature priorities.',
  },
  {
    label: 'COMPETITIVE ANALYSIS',
    statValue: 12,
    statSuffix: ' apps audited',
    description: 'Benchmarked Revolut, Wise, Monzo, and N26. Identified white space: premium design + deep local payment integrations.',
  },
  {
    label: 'USER JOURNEY',
    statValue: 6,
    statSuffix: ' key flows',
    description: 'Mapped end-to-end journeys for onboarding, transfer, payments, and analytics. Identified 14 friction points to eliminate.',
  },
  {
    label: 'INFORMATION ARCHITECTURE',
    statValue: 4,
    statSuffix: '-tab structure',
    description: 'Card sorting with 32 users revealed optimal navigation grouping. Reduced menu depth from 5 levels to 2.',
  },
  {
    label: 'WIREFRAMING',
    statValue: 120,
    statSuffix: '+ screens',
    description: 'Low and mid-fidelity wireframes iterated through 4 rounds. Each iteration tested with real users before progressing.',
  },
];

// ClientFeedbackSection
export const clientFeedbackQuote = {
  quote:
    '“We had a great experience working with Glowingsoft team. They developed a high-quality Angular frontend and successfully integrated it with our wallet backend with excellent precision. Communication was clear throughout the project, and they were responsive to feedback and quick to implement changes. I highly recommend them for any serious project.”',
  name: 'Hassan Yusuf',
  title: 'CTO, SomBank',
};

// FinalCtaSection
export const finalCtaSectionData: FinalCtaSectionData = {
  primaryColorVar: 'var(--tplus-primary)',
  eyebrow: {
    text: "LET'S BUILD TOGETHER",
    className:
      'inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.15em] text-white',
  },
  lines: [
    {
      text: 'Are you looking for a Fintech Mobile Apps Development Company?',
      className: 'font-righteous text-3xl leading-tight text-white sm:text-4xl',
    },
  ],
};

// MobileAppDesignSection
export const mobileAppDesignSectionData: MobileAppDesignSectionData = {
  heading: {
    prefix: 'Mobile App ',
    accent: 'Design',
    className: 'font-righteous text-4xl leading-[1.1] text-[var(--tplus-heading)] sm:text-5xl',
    accentClassName: 'text-[var(--tplus-accent)]',
  },
  decoration: {
    glows: [
      {
        className: 'pointer-events-none absolute -left-32 top-1/2 -z-0 h-[36rem] w-[36rem] -translate-y-1/2 opacity-70 blur-3xl',
        background: 'radial-gradient(circle, rgba(47, 128, 255, 0.22), transparent 65%)',
      },
      {
        className: 'pointer-events-none absolute -right-32 top-1/2 -z-0 h-[36rem] w-[36rem] -translate-y-1/2 opacity-70 blur-3xl',
        background: 'radial-gradient(circle, rgba(30, 46, 139, 0.16), transparent 65%)',
      },
    ],
    watermarkLogo: {
      src: TPLUS_ASSETS.logo,
      className: 'pointer-events-none absolute right-8 top-1/2 -z-0 hidden h-[16rem] w-auto -translate-y-1/2 opacity-[0.05] lg:block xl:right-24',
    },
    wordmark: {
      text: 'T-PLUS',
      className:
        'pointer-events-none absolute -right-10 bottom-8 -z-0 hidden rotate-[-14deg] whitespace-nowrap font-righteous text-[6rem] text-[var(--tplus-primary)] opacity-[0.06] sm:text-[7rem] lg:block',
    },
  },
  mockupSrc: TPLUS_ASSETS.mobileAppDesignMockup,
  mockupAlt:
    'Gallery of fifteen T-PLUS mobile app screens covering onboarding, login, payments, transfers, notifications, and account details',
};
