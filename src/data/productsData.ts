import glowingifyDashboard from '../assets/images/product/glowingify-dashboard-overview.png';
import glowingifyDeviceMockup from '../assets/images/product/glowingify-device-mockup.png';
import glowingifyEcosystem from '../assets/images/product/glowingify-ecosystem.png';
import glowingifyLogo from '../assets/images/product/glowingify-logo.png';
import type { FAQItem } from '../sections/company-services/ServiceFAQ';

export type ModuleIconKey =
  | 'project'
  | 'processes'
  | 'meetings'
  | 'leads'
  | 'hr'
  | 'finance'
  | 'realEstate'
  | 'dairy'
  | 'workforce'
  | 'gym'
  | 'goals'
  | 'assets'
  | 'furniture'
  | 'jobs'
  | 'relationship'
  | 'restaurant'
  | 'smartLinks'
  | 'society'
  | 'vendors';

export type ProductModule = {
  title: string;
  /** Short category tag shown under the title, e.g. "Boards · Milestones". */
  tag?: string;
  description: string;
  icon?: ModuleIconKey;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  heroImage?: string;
  showcaseImage?: string;
  ecosystemImage?: string;
  logo?: string;
  websiteUrl?: string;
  themeColor: string;
  tags: string[];
  features: string[];
  modules?: ProductModule[];
  additionalModules?: ProductModule[];
  faqs?: FAQItem[];
  comingSoon?: boolean;
  externalUrl?: string;
};

export const products: Product[] = [
  {
    slug: 'glowingify',
    name: 'Glowingify',
    tagline: 'All-in-One Business Management Platform',
    description:
      "Glowingify unifies HR, projects, accounting, and rental management into a single command center. It cuts administrative overhead and keeps every department aligned, and it's the same system we use to run our own operations.",
    image: glowingifyDeviceMockup,
    heroImage: glowingifyDashboard,
    showcaseImage: glowingifyDeviceMockup,
    ecosystemImage: glowingifyEcosystem,
    logo: glowingifyLogo,
    websiteUrl: 'https://glowingify.com',
    themeColor: '#D50000',
    tags: ['Business Management Suite', 'Enterprise Software'],
    features: [
      'HR, Attendance & Payroll Management',
      'Projects, Boards & Goal Tracking',
      'Integrated Accounting & Rental Management',
    ],
    modules: [
      {
        title: 'Project Management',
        tag: 'Boards · Milestones',
        description: 'Create a workspace, add your team, and manage boards, milestones, and tasks from a single project hub.',
        icon: 'project',
      },
      {
        title: 'Processes',
        tag: 'SOPs · Policies',
        description: 'Define roles, attach job descriptions, and govern daily operations with SOPs, policies, risks, and incidents.',
        icon: 'processes',
      },
      {
        title: 'Meetings Management',
        tag: 'Calendar · Notes',
        description: 'Schedule meetings, keep notes, and track follow-ups on a shared calendar built into your workspace.',
        icon: 'meetings',
      },
      {
        title: 'Leads & CRM',
        tag: 'Pipeline · Campaigns',
        description: 'Run your sales pipeline from lead sources and campaigns through to follow-ups, all inside one CRM.',
        icon: 'leads',
      },
      {
        title: 'HR & Attendance',
        tag: 'Attendance · Leave',
        description: 'Track attendance, manage leave, and keep day-to-day HR processes organized for your whole team.',
        icon: 'hr',
      },
      {
        title: 'Financial Management',
        tag: 'Income · Expenses',
        description: 'Track income and expenses and keep financial records centralized and accurate.',
        icon: 'finance',
      },
      {
        title: 'Real Estate',
        tag: 'Properties · Tenants',
        description: 'Register properties, assign tenants and leases, and track rent from one property management module.',
        icon: 'realEstate',
      },
      {
        title: 'Restaurant',
        tag: 'Menu · Orders',
        description: 'Set up branches, build your menu, and manage orders with built-in QR ordering support.',
        icon: 'restaurant',
      },
      {
        title: 'Dairy & Livestock Management',
        tag: 'Animals · Milk',
        description: 'Manage animal records and milk production tracking as part of your daily operations.',
        icon: 'dairy',
      },
      {
        title: 'Workforce Management',
        tag: 'Availability · Allocations',
        description: 'Plan workforce availability and allocations so the right people are assigned to the right work.',
        icon: 'workforce',
      },
      {
        title: 'Gym Management',
        tag: 'Members · Plans',
        description: 'Set up membership plans and manage member registration, activity, and payments in one place.',
        icon: 'gym',
      },
      {
        title: 'Goals',
        tag: 'Targets · Progress',
        description: 'Define targets with clear owners and timelines, then track progress as work moves forward.',
        icon: 'goals',
      },
    ],
    additionalModules: [
      {
        title: 'Assets Management',
        tag: 'Categories · Registry',
        description: 'Organize assets into categories with a central registry for tracking and reporting.',
        icon: 'assets',
      },
      {
        title: 'Furniture Management',
        tag: 'Catalog · Stock',
        description: 'Manage your furniture catalog and stock levels from a single inventory view.',
        icon: 'furniture',
      },
      {
        title: 'Jobs',
        tag: 'Posts · Candidates',
        description: 'Publish job openings, organize designations, and collect candidate applications in one place.',
        icon: 'jobs',
      },
      {
        title: 'Relationship Management',
        tag: 'People · Follow-ups',
        description: 'Track people, organizations, and follow-ups so no relationship or opportunity slips through.',
        icon: 'relationship',
      },
      {
        title: 'Smart Links',
        tag: 'Pages · Socials',
        description: 'Build simple pages and centralize your social and web links in one shareable spot.',
        icon: 'smartLinks',
      },
      {
        title: 'Society Management',
        tag: 'Residents · Visitors',
        description: 'Manage residents, visitors, and day-to-day community operations from one dashboard.',
        icon: 'society',
      },
      {
        title: 'Vendors Management',
        tag: 'Suppliers · Categories',
        description: 'Organize suppliers by category and keep vendor relationships and records in one place.',
        icon: 'vendors',
      },
    ],
    faqs: [
      {
        question: 'What is Glowingify?',
        answer:
          "Glowingify is Glowingsoft's own all-in-one business management platform, unifying HR, projects, accounting, and more into a single system. It's the same platform we use to run our own operations.",
      },
      {
        question: 'Is Glowingify actively used, or just a demo?',
        answer:
          "It's actively used. Glowingify is the production admin platform our team runs day-to-day operations on, not a shelved prototype.",
      },
      {
        question: 'Can we license or use Glowingify for our own business?',
        answer:
          "We're open to discussing licensing or white-label arrangements case by case. Reach out and we'll tell you what's realistic for your use case.",
      },
      {
        question: 'What modules does Glowingify include?',
        answer:
          'Glowingify covers 19 modules in total, including project management, HR and attendance, financial management, CRM, real estate, and more. Core modules are detailed above, and additional specialized modules cover more niche operations.',
      },
      {
        question: 'Can we get a demo of Glowingify?',
        answer: 'Yes. Reach out and we can walk you through a live demo so you can see the real product before deciding if it fits your business.',
      },
      {
        question: 'Can you build something similar to Glowingify for us?',
        answer:
          "Yes. Glowingify is proof of what our team can ship in production, not just a portfolio piece. If you want similar functionality built specifically for your business, that's exactly the kind of custom development work we do.",
      },
    ],
  },
];

export const getProductBySlug = (slug: string): Product | undefined => products.find((p) => p.slug === slug);
