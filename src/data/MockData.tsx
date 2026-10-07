interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  companyLogo?: string;
  testimonialVideo?: string;
}

import angelsbond from '../assets/images/clientLogo/angelsbond.png';
// import select from '../assets/images/clientLogo/seleckt.png';

import accountyLogo from '../assets/images/testimonial/testimonialmages/accountyLogo.png';
import naseejLogo from '../assets/images/testimonial/testimonialmages/naseejLogo.png';
import seranityLogo from '../assets/images/testimonial/testimonialmages/seranityLogo.png';
import borrow from '../assets/images/testimonial/testimonialmages/borrow.png';
import foxnoxLogo from '../assets/images/testimonial/testimonialmages/foxnoxLogo.png';
import JourneyLogo from '../assets/images/testimonial/testimonialmages/journey.png';

// Client images
import foxnoxClient from '../assets/images/testimonial/compressClientImages/foxnox.webp';
import serenityClient from '../assets/images/testimonial/compressClientImages/Serenity.webp';
import accountyClient from '../assets/images/testimonial/compressClientImages/accounty.webp';
import borrowClient from '../assets/images/testimonial/compressClientImages/borrow.webp';
import naseejClient from '../assets/images/testimonial/compressClientImages/naseej.webp';
import angelsbondClient from '../assets/images/testimonial/compressClientImages/girlAvatar.webp';
import JourneyClient from '../assets/images/testimonial/compressClientImages/David.webp';

import mind from '../assets/icons/svg/mind.svg';
import processor from '../assets/icons/svg/processor.svg';
import rocket from '../assets/icons/svg/rocket.svg';
import security from '../assets/icons/svg/security.svg';
import shakeHand from '../assets/icons/svg/shakeHand.svg';
import users from '../assets/icons/svg/users.svg';

// services
import ai from '../assets/icons/svg/ai.svg';
import consulting from '../assets/icons/svg/consulting.svg';
import dataScience from '../assets/icons/svg/dataScience.svg';
import ml from '../assets/icons/svg/ml.svg';
import mobile from '../assets/icons/svg/mobile.svg';
import qa from '../assets/icons/svg/qa.svg';
import socialMedia from '../assets/icons/svg/socialMedia.svg';
import uix from '../assets/icons/svg/uiux.svg';
import web from '../assets/icons/svg/web.svg';

// Industries
import ecom from '../assets/icons/svg/ecom.svg';
import education from '../assets/icons/svg/education.svg';
import finance from '../assets/icons/svg/finance.svg';
import healthCare from '../assets/icons/svg/healthCare.svg';
import logistics from '../assets/icons/svg/logistics.svg';
import manufacturing from '../assets/icons/svg/manufacturing.svg';
import reaEstate from '../assets/icons/svg/rea;Estate.svg';
import travel from '../assets/icons/svg/travel.svg';

export const whyGlowingsoftTechnologiesData = [
  {
    id: 1,
    icon: shakeHand,
    title: 'Financial-Grade Engineering Discipline',
    description:
      'We Build Software The Way Regulated Industries Require — Rigorous Testing, Careful Architecture, And Attention To The Details That Matter When Real Money And Real Data Are On The Line.',
    category: 'discipline',
  },
  {
    id: 2,
    icon: mind,
    title: 'Business Outcomes, Not Just Code',
    description:
      'Every System We Build Is Measured Against The Business Problem It Solves — Faster Transactions, Fewer Manual Errors, Clearer Decisions — Not Just Shipped Features.',
    category: 'strategy',
  },
  {
    id: 3,
    icon: rocket,
    title: 'Proven Delivery For Complex Systems',
    description:
      "From Banking Apps To Fleet Management Platforms, We've Shipped Production Systems With Real Users, Real Transactions, And Real Operational Stakes.",
    category: 'delivery',
  },
  {
    id: 4,
    icon: processor,
    title: 'Deep FinTech & Enterprise Insight',
    description:
      'We Understand The Workflows Behind Digital Banking, Lending, Logistics, And Enterprise Operations — So We Design Systems That Fit How Your Business Actually Runs.',
    category: 'expertise',
  },
  {
    id: 5,
    icon: users,
    title: 'Built To Scale With You',
    description:
      "Whether You're Processing A Hundred Transactions A Day Or A Million, Our Architecture Is Designed To Grow Securely And Reliably Alongside Your Business.",
    category: 'scalability',
  },
  {
    id: 6,
    icon: security,
    title: 'Security & Compliance By Design',
    description: "Privacy, Auditability, And Compliance Aren't Bolted On After Launch — They're Built Into Every System From The First Line Of Code.",
    category: 'security',
  },
];

export const servicesWeOfferData = [
  {
    title: 'Enterprise Software',
    description:
      'Business platforms, customer portals, and internal systems that replace fragile spreadsheets with reliable, purpose-built software.',
    icon: web,
    url: '/enterprise-software-development',
  },
  {
    title: 'Financial Mobile Apps',
    description: 'Digital banking, payment, wallet, and lending apps engineered for security, compliance, and real transaction volume.',
    icon: mobile,
    url: '/fintech-mobile-app-development',
  },
  {
    title: 'Mobile Platforms',
    description: 'Customer, employee, and enterprise apps built on a single cross-platform codebase, with native performance.',
    icon: mobile,
    url: '/mobile-platforms',
  },
  {
    title: 'Product & Interface Design',
    description: 'Trust-first UI/UX for financial and enterprise products, where clarity and compliance directly affect conversion.',
    icon: uix,
    url: '/product-interface-design',
  },
  {
    title: 'Social Media Marketing',
    description:
      'We create impactful social media campaigns that blend creative content with data-driven strategy. From brand awareness to lead generation.',
    icon: socialMedia,
    url: '/social-media-marketing',
  },
  {
    title: 'SEO Marketing',
    description: 'We create impactful SEO strategies that blend creative content with data-driven insights. From brand awareness to lead generation.',
    icon: socialMedia,
    url: '/seo-marketing',
  },
  {
    title: 'Quality Assurance & Reliability',
    description: "Rigorous manual and automated testing built for financial and enterprise systems where failure isn't an option.",
    icon: qa,
    url: '/quality-assurance-reliability',
  },
  {
    title: 'Digital Transformation Consulting',
    description: 'Legacy system audits and de-risked migration roadmaps for financial institutions and enterprises modernizing critical systems.',
    icon: consulting,
    url: '/digital-transformation-consulting',
  },
  {
    title: 'Business Intelligence',
    description:
      'Transaction dashboards, revenue reporting, and executive analytics that turn operational data into decisions leadership can act on.',
    icon: dataScience,
    url: '/business-intelligence-dashboards',
  },
  {
    title: 'Predictive Analytics & ML',
    description:
      'Explainable machine learning for fraud detection, risk scoring, and customer behavior — built for audit and production, not just a notebook.',
    icon: ml,
    url: '/predictive-analytics-machine-learning',
  },
  {
    title: 'AI Business Automation',
    description: 'AI assistants, workflow automation, and document processing that eliminate manual work across financial and operational teams.',
    icon: ai,
    url: '/ai-business-automation',
  },
];

// Foundational dev/design/data services — kept as their own section (not merged
// into servicesWeOfferData above) so they stay visible without diluting the
// fintech/enterprise positioning of the primary grid. Skips titles that already
// have a near-duplicate above (Social Media Marketing, SEO Marketing, QA).
export const coreServicesData = [
  {
    title: 'Web Development',
    description: 'Fast, secure, scalable web applications built with React, Next.js, Node.js, and modern frameworks tailored to your business.',
    icon: web,
    url: '/website-development',
  },
  {
    title: 'Mobile App Development',
    description: 'High-performance native and cross-platform mobile apps for iOS and Android that engage users and drive growth.',
    icon: mobile,
    url: '/mobile-app-development',
  },
  {
    title: 'UI/UX Design',
    description: 'Intuitive, beautiful interfaces that improve user engagement and drive conversions across web and mobile.',
    icon: uix,
    url: '/ui-ux-design',
  },
  {
    title: 'Data Science',
    description: 'Advanced analytics, visualisation, and predictive modelling that unlock insights hidden in your data.',
    icon: dataScience,
    url: '/data-science',
  },
  {
    title: 'Artificial Intelligence Training',
    description: 'Custom AI solutions including NLP, computer vision, and intelligent automation trained for your business.',
    icon: ai,
    url: '/artificial-intelligence',
  },
  {
    title: 'Business Development',
    description: 'Strategic consulting and digital transformation planning that turns your business vision into a scalable roadmap.',
    icon: consulting,
    url: '/consulting',
  },
];

// Business-outcome grouping of our services, used on the homepage.
// Each card links to its dedicated FinTech/enterprise landing page.
export const homepageServiceGroupsData = [
  {
    title: 'Financial Infrastructure',
    description: 'Digital banking apps, payment platforms, wallets, and lending systems engineered for security, compliance, and scale.',
    icon: finance,
    url: '/fintech-mobile-app-development',
  },
  {
    title: 'Enterprise Software',
    description:
      'Business platforms, customer portals, and internal systems that replace fragile spreadsheets with reliable, purpose-built software.',
    icon: web,
    url: '/enterprise-software-development',
  },
  {
    title: 'AI Business Automation',
    description: 'AI assistants, workflow automation, and document processing that eliminate manual work and accelerate operations.',
    icon: ai,
    url: '/ai-business-automation',
  },
  {
    title: 'Business Intelligence',
    description: 'Real-time dashboards and executive reporting that turn raw operational data into decisions your leadership team can act on.',
    icon: dataScience,
    url: '/business-intelligence-dashboards',
  },
  {
    title: 'Mobile Platforms',
    description: 'Customer, employee, and enterprise apps built for performance, security, and long-term scalability.',
    icon: mobile,
    url: '/mobile-platforms',
  },
  {
    title: 'Quality Assurance & Reliability',
    description:
      'Rigorous manual and automated testing that catches issues before your customers do — critical when real transactions are on the line.',
    icon: qa,
    url: '/quality-assurance-reliability',
  },
  {
    title: 'Digital Transformation Consulting',
    description: 'Strategic guidance to modernize legacy systems, plan your technology roadmap, and de-risk complex migrations.',
    icon: consulting,
    url: '/digital-transformation-consulting',
  },
  {
    title: 'Predictive Analytics & Machine Learning',
    description: 'Machine learning models that forecast risk, detect fraud, and personalize customer experiences at scale.',
    icon: ml,
    url: '/predictive-analytics-machine-learning',
  },
  {
    title: 'Product & Interface Design',
    description: 'Interfaces your customers and compliance teams can trust — designed for clarity, conversion, and usability.',
    icon: uix,
    url: '/product-interface-design',
  },
];

export const industriesWeServeData = [
  {
    title: 'Real Estate',
    description:
      'We deliver intuitive property apps featuring smart search, virtual tours, CRM tools, and seamless lead pipelines—making buying, selling, and portfolio management effortless for agents and clients.',
    icon: reaEstate,
  },
  {
    title: 'Healthcare',
    description:
      'Our HIPAA-compliant patient and provider apps support EHR integration, telehealth visits, real-time monitoring, and secure communication—enhancing care delivery and patient engagement.',
    icon: healthCare,
  },
  {
    title: 'E-Commerce & Retail',
    description:
      'We build robust mobile shopping platforms with secure payment gateways, personalized recommendations, and loyalty systems—designed to elevate customer journeys and boost sales.',
    icon: ecom,
  },
  {
    title: 'Education',
    description:
      'From e-learning platforms to interactive classroom tools, we create mobile apps that support remote instruction, student-teacher collaboration, and performance tracking for better learning outcomes.',
    icon: education,
  },
  {
    title: 'Manufacturing',
    description:
      'Our solutions integrate IoT devices to provide real-time data analytics, workforce coordination, and inventory visibility—empowering manufacturers to drive operational efficiency.',
    icon: manufacturing,
  },
  {
    title: 'Finance & Banking',
    description:
      'Secure, scalable mobile applications with end-to-end encryption, compliance (PCI-DSS, GDPR), and real-time transaction support—built for modern banking and investment services.',
    icon: finance,
  },
  {
    title: 'Logistics & Transportation',
    description:
      'Fleet tracking, route optimization, delivery monitoring, and smart dispatch tools—powered by GPS and IoT integration—to enhance logistics efficiency and visibility.',
    icon: logistics,
  },
  {
    title: 'Travel & Hospitality',
    description:
      'We create engaging apps for booking, guest services, and loyalty rewards with real-time updates, location features, and seamless integration with reservations and property systems.',
    icon: travel,
  },
  {
    title: 'Energy & Utilities',
    description:
      'We develop smart grid solutions and mobile apps for real-time energy monitoring, outage reporting, and efficient resource management—optimizing sustainability and operational performance.',
    icon: web,
  },
];

export const jobOpeningsData = [
  {
    title: 'Senior Python Developer with DevOps Expertise',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
  {
    title: 'Technical Product Owner',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
  {
    title: 'Senior Power BI Developer',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
  {
    title: 'Senior UI/UX Designer',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
  {
    title: 'Social Media Executive',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
  {
    title: 'Full Stack Java Engineer',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
  {
    title: 'Graduate Trainee - AI/ML',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
  {
    title: 'Pre-Sales Associate',
    type: 'Hybrid',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
  {
    title: 'Pre-Sales Engineer',
    type: 'Hybrid',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
  {
    title: 'Business Development Associate',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
  {
    title: 'Business Developer',
    type: 'Hybrid',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
  },
];

export const overViewData = [
  {
    title: 'Mobile-First Approach',
    description:
      'We design responsive, scalable apps that offer a seamless user experience across all devices — ensuring your product always looks and works great.',
    icon: reaEstate,
  },
  {
    title: 'Cross-Platform Excellence',
    description: 'From iOS to Android to Web — we build robust applications that work flawlessly across platforms, saving time and costs.',
    icon: healthCare,
  },
  {
    title: 'Seamless Integrations',
    description:
      'Our solutions connect effortlessly with APIs, payment gateways, third-party services, and internal systems — enabling smooth business operations.',
    icon: ecom,
  },
  {
    title: 'Performance & Scalability',
    description:
      'Whether you’re launching a startup or scaling a global platform, our apps are built to handle growth and ensure lightning-fast performance.',
    icon: education,
  },
  {
    title: 'Tailored Business Solutions',
    description: 'We don’t do one-size-fits-all. Our custom apps are crafted to solve your specific challenges and drive measurable impact.',
    icon: manufacturing,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 5,
    name: 'Vern Samuels',
    role: 'Founder & CEO',
    company: 'Borrow',
    content:
      'Tausif and his team at Glowingsoft Technologies are highly professional and skilled. They handled both my mobile app and web development projects with great attention to detail and delivered everything on time. Communication throughout the process was smooth and efficient. I truly appreciate their dedication and expertise. I highly recommend them and look forward to working together again in the future',
    avatar: borrowClient,
    companyLogo: borrow,
  },
  {
    id: 1,
    name: 'Sebastian Boehner',
    role: 'Founder & CEO',
    company: 'Accounty SaaS',
    content:
      'Tausif and his team have been instrumental in bringing my long-term vision of a complete accounting system to life. They took the time to thoroughly understand my requirements and ensured that every module was delivered to meet expectations. Despite the complexity of the project, the team executed it seamlessly, and I’m very satisfied with the outcome. I will now be using the system and look forward to returning for future enhancements and ongoing support',
    avatar: accountyClient,
    companyLogo: accountyLogo,
  },
  {
    id: 2,
    name: 'Muhammad Al Shaibi',
    role: 'Founder & CEO',
    company: 'Naseej',
    content:
      'I am very impressed with their professionalism and mainly how friendly they are, it was not only about business, we built a relationship as well. They completed the project successfully, on time, and with quality, while guiding me and suggesting for me better options instead of just sticking blindly to what I requested. I plan to work with them in the near future again. I highly recommend them for any future work',
    avatar: naseejClient,
    companyLogo: naseejLogo,
  },
  {
    id: 3,
    name: 'Arturo Elias Slim',
    role: 'Founder & CEO',
    company: 'Serenity AI',
    content:
      'Tausif and GlowingSoft Technologies deliver exceptional full-stack development services. Their expertise in both front-end and back-end technologies ensures smooth, dynamic solutions. The team is highly professional, providing innovative and efficient results. Their commitment to quality makes them stand out in the tech industry. Also the team is amazing with everything they have done, all the meetings, and availability always. The best team I have work with! Mobile App development',
    avatar: serenityClient,
    companyLogo: seranityLogo,
  },
  {
    id: 4,
    name: 'Maria Tan',
    role: 'Founder & CEO',
    company: 'Angelsbond',
    content:
      'What a fantastic experience working with Tausif and his team! Tausif was always responsive, full of creative suggestions, and truly cared about making the project better. I really appreciate how accommodating he was even when something was technically out of scope, he helped find smart workarounds so we could still move forward. Tausif’s dedication, flexibility and very skilled team made a real difference in bringing this vision to life. Thank you all for being such a valuable part of the journey and I’m excited to work on more projects together. Highly recommend!!!',
    avatar: angelsbondClient,
    companyLogo: angelsbond,
  },
  {
    id: 6,
    name: 'Caleb',
    role: 'CEO of Foxnox',
    company: 'Foxnox',
    content:
      'Tausif was more than just a developer. He truly cared about the success of my project. He consistently delivered high-quality work, communicated clearly, and always looked for ways to improve the app. You can tell he takes pride in what he builds, and that made all the difference. I’d highly recommend working with him and hope to again in the future',
    avatar: foxnoxClient,
    companyLogo: foxnoxLogo,
  },
  {
    id: 6,
    name: 'David',
    role: 'CEO of Journey',
    company: 'Journey',
    content:
      'Tausif was more than just a developer. He truly cared about the success of my project. He consistently delivered high-quality work, communicated clearly, and always looked for ways to improve the app. You can tell he takes pride in what he builds, and that made all the difference. I’d highly recommend working with him and hope to again in the future',
    avatar: JourneyClient,
    companyLogo: JourneyLogo,
    testimonialVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
];

export const customClients = [
  {
    id: 1,
    name: 'Sebastian Boehner',
    role: 'Founder & CEO',
    company: 'Accounty SaaS',
    content:
      'Tausif and his team have been instrumental in bringing my long-term vision of a complete accounting system to life. They took the time to thoroughly understand my requirements and ensured that every module was delivered to meet expectations. Despite the complexity of the project, the team executed it seamlessly, and I’m very satisfied with the outcome. I will now be using the system and look forward to returning for future enhancements and ongoing support',
    image: accountyClient,
    companyLogo: accountyLogo,
  },
  {
    id: 2,
    name: 'Muhammad Al Shaibi',
    role: 'Founder & CEO',
    company: 'Naseej',
    content:
      'I am very impressed with their professionalism and mainly how friendly they are, it was not only about business, we built a relationship as well. They completed the project successfully, on time, and with quality, while guiding me and suggesting for me better options instead of just sticking blindly to what I requested. I plan to work with them in the near future again. I highly recommend them for any future work',
    image: naseejClient,
    companyLogo: naseejLogo,
  },
  {
    id: 3,
    name: 'Arturo Elias Slim',
    role: 'Founder & CEO',
    company: 'Serenity AI',
    content:
      'Tausif and GlowingSoft Technologies deliver exceptional full-stack development services. Their expertise in both front-end and back-end technologies ensures smooth, dynamic solutions. The team is highly professional, providing innovative and efficient results. Their commitment to quality makes them stand out in the tech industry. Also the team is amazing with everything they have done, all the meetings, and availability always. The best team I have work with! Mobile App development',
    image: serenityClient,
    companyLogo: seranityLogo,
    // testimonialVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: 4,
    name: 'Maria Tan',
    role: 'Founder & CEO',
    company: 'Angelsbond',
    content:
      'What a fantastic experience working with Tausif and his team! Tausif was always responsive, full of creative suggestions, and truly cared about making the project better. I really appreciate how accommodating he was even when something was technically out of scope, he helped find smart workarounds so we could still move forward. Tausif’s dedication, flexibility and very skilled team made a real difference in bringing this vision to life. Thank you all for being such a valuable part of the journey and I’m excited to work on more projects together. Highly recommend!!!',
    image: angelsbondClient,
    companyLogo: angelsbond,
  },
  {
    id: 5,
    name: 'Vern Samuels',
    role: 'Founder & CEO',
    company: 'Borrow',
    content:
      'Tausif and his team at Glowingsoft Technologies are highly professional and skilled. They handled both my mobile app and web development projects with great attention to detail and delivered everything on time. Communication throughout the process was smooth and efficient. I truly appreciate their dedication and expertise. I highly recommend them and look forward to working together again in the future',
    image: borrowClient,
    companyLogo: borrow,
    // testimonialVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: 6,
    name: 'Caleb',
    role: 'CEO of Foxnox',
    company: 'Foxnox',
    content:
      'Tausif was more than just a developer. He truly cared about the success of my project. He consistently delivered high-quality work, communicated clearly, and always looked for ways to improve the app. You can tell he takes pride in what he builds, and that made all the difference. I’d highly recommend working with him and hope to again in the future',
    image: foxnoxClient,
    companyLogo: foxnoxLogo,
  },
  {
    id: 7,
    name: 'David',
    role: 'CEO of Journey',
    company: 'Journey',
    content:
      'Tausif was more than just a developer. He truly cared about the success of my project. He consistently delivered high-quality work, communicated clearly, and always looked for ways to improve the app. You can tell he takes pride in what he builds, and that made all the difference. I’d highly recommend working with him and hope to again in the future',
    image: JourneyClient,
    companyLogo: JourneyLogo,
    testimonialVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: 8,
    name: 'Arturo Elias Slim',
    role: 'Founder & CEO',
    company: 'Serenity AI',
    content:
      'Tausif and GlowingSoft Technologies deliver exceptional full-stack development services. Their expertise in both front-end and back-end technologies ensures smooth, dynamic solutions. The team is highly professional, providing innovative and efficient results. Their commitment to quality makes them stand out in the tech industry. Also the team is amazing with everything they have done, all the meetings, and availability always. The best team I have work with! Mobile App development',
    image: serenityClient,
    companyLogo: seranityLogo,
    // testimonialVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: 9,
    name: 'Sebastian Boehner',
    role: 'Founder & CEO',
    company: 'Accounty SaaS',
    content:
      'Tausif and his team have been instrumental in bringing my long-term vision of a complete accounting system to life. They took the time to thoroughly understand my requirements and ensured that every module was delivered to meet expectations. Despite the complexity of the project, the team executed it seamlessly, and I’m very satisfied with the outcome. I will now be using the system and look forward to returning for future enhancements and ongoing support',
    image: accountyClient,
    companyLogo: accountyLogo,
  },
];

export const servicesData = [
  {
    id: '01',
    title: 'Custom AI & Software Solutions',
    points: [
      'Delivering AI-powered applications tailored to real business challenges',
      'Building intelligent, data-driven systems using custom AI/ML models',
      'In-house experts lead seamless AI & ML integration',
      'Smart consulting to fuel innovation and digital transformation',
    ],
  },
  {
    id: '02',
    title: 'Offshore & Nearshore Engineering',
    points: [
      'Dedicated teams on-site or nearshore to support smooth collaboration',
      'Development hubs operating in MENA and LATAM regions',
      'Deep business knowledge paired with cutting-edge technical skills',
      'Scalable solutions that align with your business goals',
    ],
  },
  {
    id: '03',
    title: 'Global Delivery & Innovation Centers',
    points: [
      'Access elite talent and expert teams to power business outcomes',
      'AI-powered infrastructure for faster, smarter delivery',
      'Specialized teams built via our Centers of Excellence (CoEs)',
      "Proven 'Diamond Team Structure' to support cross-functional growth",
    ],
  },
];

export const PortfolioBlocks = [
  // Column 1
  [
    {
      title: 'Web Development',
      description:
        'We craft responsive, SEO-optimized websites using modern technologies that deliver exceptional user experiences and drive results.',
    },
    {
      title: 'Social Media Marketing',
      description:
        'We help brands grow online with tailored strategies, content creation, and campaign management that maximizes reach and engagement.',
    },
    {
      title: 'Data Science',
      description: 'We unlock business insights through advanced data analytics, predictive modeling, and custom reporting.',
    },
  ],

  // Column 2
  [
    {
      title: 'Mobile App Development',
      description:
        'From iOS to Android, we develop high-performance native and cross-platform apps tailored to your business needs and user behavior.',
    },
    {
      title: 'QA & Testing',
      description: 'Ensure your product is bug-free, stable, and high-quality through our comprehensive manual and automated testing services.',
    },
    {
      title: 'Machine Learning',
      description: 'Build intelligent systems with ML solutions that automate tasks, personalize user experiences, and optimize performance.',
    },
  ],

  // Column 3
  [
    {
      title: 'Graphic Design',
      description: 'Our creative team designs stunning visuals — from branding to UI/UX — that capture attention and leave a lasting impact.',
    },
    {
      title: 'Consulting & Strategy',
      description:
        'We provide expert digital strategy and project consulting to align technology with your goals — from startup ideation to enterprise scaling.',
    },
    {
      title: 'Artificial Intelligence',
      description: 'From chatbots to recommendation engines, we integrate AI-driven features that enhance decision-making and boost user engagement.',
    },
  ],
];

export const extendedJobData = [
  {
    id: 1,
    title: 'Senior Python Developer with DevOps Expertise',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
    description:
      'We are seeking a highly skilled Senior Python Developer with DevOps expertise to join our dynamic team. The ideal candidate will have extensive experience in Python development, cloud technologies, and DevOps practices.',
    responsibilities: [
      'Design, develop, and maintain scalable Python applications',
      'Implement and manage CI/CD pipelines using modern DevOps tools',
      'Collaborate with cross-functional teams to deliver high-quality software solutions',
      'Optimize application performance and ensure system reliability',
      'Mentor junior developers and contribute to technical decision-making',
      'Implement automated testing and deployment strategies',
      'Monitor system performance and troubleshoot issues',
    ],
    requirements: [
      '5+ years of experience in Python development',
      'Strong experience with Django/Flask frameworks',
      'Proficiency in DevOps tools (Docker, Kubernetes, Jenkins)',
      'Experience with cloud platforms (AWS, Azure, or GCP)',
      'Knowledge of database systems (PostgreSQL, MongoDB)',
      'Experience with version control systems (Git)',
      'Strong problem-solving and analytical skills',
    ],
    qualifications: [
      "Bachelor's degree in Computer Science or related field",
      'Professional certifications in cloud platforms (preferred)',
      'Experience with microservices architecture',
      'Knowledge of Infrastructure as Code (Terraform, CloudFormation)',
      'Experience with monitoring tools (Prometheus, Grafana)',
    ],
    benefits: [
      'Competitive salary package',
      'Health insurance coverage',
      'Professional development opportunities',
      'Flexible working hours',
      'Annual performance bonuses',
      'Modern office environment',
      'Career advancement opportunities',
    ],
    experience: '5+ years',
    salary: 'Competitive based on experience',
  },
  {
    id: 2,
    title: 'Technical Product Owner',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
    description:
      'Join our team as a Technical Product Owner where you will bridge the gap between business requirements and technical implementation. You will work closely with stakeholders to define product vision and guide development teams.',
    responsibilities: [
      'Define and prioritize product backlog based on business value',
      'Collaborate with stakeholders to gather and analyze requirements',
      'Work closely with development teams to ensure successful delivery',
      'Create detailed user stories and acceptance criteria',
      'Conduct sprint planning and review sessions',
      'Monitor product performance and user feedback',
      'Ensure products meet quality standards and business objectives',
    ],
    requirements: [
      '3+ years of experience as Product Owner or similar role',
      'Strong technical background with understanding of software development',
      'Experience with Agile/Scrum methodologies',
      'Excellent communication and stakeholder management skills',
      'Experience with product management tools (Jira, Confluence)',
      'Understanding of UX/UI principles',
      'Data-driven decision making skills',
    ],
    qualifications: [
      "Bachelor's degree in Computer Science, Engineering, or Business",
      'Product Management certifications (preferred)',
      'Experience in software development lifecycle',
      'Knowledge of market research and competitive analysis',
      'Experience with analytics tools (Google Analytics, Mixpanel)',
    ],
    benefits: [
      'Competitive salary package',
      'Health insurance coverage',
      'Professional development opportunities',
      'Flexible working hours',
      'Annual performance bonuses',
      'Modern office environment',
      'Leadership development programs',
    ],
    experience: '3+ years',
    salary: 'Competitive based on experience',
  },
  {
    id: 3,
    title: 'Senior Power BI Developer',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
    description:
      'We are looking for an experienced Senior Power BI Developer to design and develop business intelligence solutions. You will be responsible for creating interactive dashboards and reports that drive business decisions.',
    responsibilities: [
      'Design and develop Power BI dashboards and reports',
      'Create data models and implement DAX calculations',
      'Integrate data from multiple sources and ensure data quality',
      'Collaborate with business users to understand reporting requirements',
      'Optimize report performance and user experience',
      'Maintain and enhance existing BI solutions',
      'Provide training and support to end users',
    ],
    requirements: [
      '4+ years of experience with Power BI development',
      'Strong knowledge of DAX and Power Query',
      'Experience with SQL Server and database design',
      'Knowledge of data warehousing concepts',
      'Experience with data integration tools',
      'Understanding of business intelligence best practices',
      'Strong analytical and problem-solving skills',
    ],
    qualifications: [
      "Bachelor's degree in Computer Science, Information Systems, or related field",
      'Microsoft Power BI certification (preferred)',
      'Experience with Azure Data Factory',
      'Knowledge of Python or R for data analysis',
      'Experience with cloud data platforms',
    ],
    benefits: [
      'Competitive salary package',
      'Health insurance coverage',
      'Professional development opportunities',
      'Flexible working hours',
      'Annual performance bonuses',
      'Modern office environment',
      'Technical certification support',
    ],
    experience: '4+ years',
    salary: 'Competitive based on experience',
  },
  {
    id: 4,
    title: 'Senior UI/UX Designer',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
    description:
      'We are seeking a creative and experienced Senior UI/UX Designer to lead the design of user-centered digital experiences. You will work on diverse projects ranging from web applications to mobile apps.',
    responsibilities: [
      'Lead UI/UX design projects from concept to implementation',
      'Create wireframes, prototypes, and high-fidelity designs',
      'Conduct user research and usability testing',
      'Collaborate with developers to ensure design implementation',
      'Maintain design systems and style guides',
      'Present design concepts to stakeholders',
      'Mentor junior designers and contribute to design strategy',
    ],
    requirements: [
      '5+ years of experience in UI/UX design',
      'Proficiency in design tools (Figma, Adobe Creative Suite)',
      'Strong portfolio demonstrating design skills',
      'Experience with user research methodologies',
      'Knowledge of responsive and mobile design principles',
      'Understanding of accessibility standards',
      'Excellent visual design and typography skills',
    ],
    qualifications: [
      "Bachelor's degree in Design, HCI, or related field",
      'Experience with design systems and component libraries',
      'Knowledge of front-end technologies (HTML, CSS)',
      'Experience with prototyping tools',
      'Understanding of business and user needs',
    ],
    benefits: [
      'Competitive salary package',
      'Health insurance coverage',
      'Creative development opportunities',
      'Flexible working hours',
      'Annual performance bonuses',
      'Modern design workspace',
      'Conference and workshop attendance',
    ],
    experience: '5+ years',
    salary: 'Competitive based on experience',
  },
  {
    id: 5,
    title: 'Social Media Executive',
    type: 'On-Site',
    department: 'Professional Services',
    employmentType: 'Full Time',
    location: 'Lahore, Punjab Pakistan',
    description:
      'Join our marketing team as a Social Media Executive where you will develop and execute social media strategies to enhance brand presence and engage with our target audience across various platforms.',
    responsibilities: [
      'Develop and implement social media strategies',
      'Create engaging content for various social media platforms',
      'Monitor social media trends and competitor activities',
      'Engage with followers and respond to comments/messages',
      'Analyze social media performance and prepare reports',
      'Collaborate with design team for visual content creation',
      'Plan and execute social media campaigns',
    ],
    requirements: [
      '2+ years of experience in social media marketing',
      'Proficiency in social media management tools',
      'Strong written and verbal communication skills',
      'Creative thinking and content creation abilities',
      'Knowledge of social media analytics tools',
      'Understanding of digital marketing principles',
      'Ability to work in a fast-paced environment',
    ],
    qualifications: [
      "Bachelor's degree in Marketing, Communications, or related field",
      'Social media marketing certifications (preferred)',
      'Experience with graphic design tools',
      'Knowledge of paid social media advertising',
      'Understanding of SEO and content marketing',
    ],
    benefits: [
      'Competitive salary package',
      'Health insurance coverage',
      'Creative development opportunities',
      'Flexible working hours',
      'Performance-based incentives',
      'Modern office environment',
      'Marketing conference attendance',
    ],
    experience: '2+ years',
    salary: 'Competitive based on experience',
  },
];
