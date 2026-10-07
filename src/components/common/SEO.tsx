import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getBlogPostBySlug } from '../../data/blogData';
import { getProductBySlug } from '../../data/productsData';
import { serviceFAQData } from '../../sections/company-services/serviceFAQData';

// Maps a route to the FAQ dataset that should power that page's FAQPage schema.
const FAQ_SERVICE_KEY_BY_PATH: Record<string, string> = {
  '/': 'homepage',
  '/ai-business-automation': 'aiBusinessAutomation',
  '/enterprise-software-development': 'enterpriseSoftware',
  '/fintech-mobile-app-development': 'fintechMobileApp',
  '/mobile-platforms': 'mobilePlatforms',
  '/product-interface-design': 'productInterfaceDesign',
  '/quality-assurance-reliability': 'qualityAssuranceReliability',
  '/digital-transformation-consulting': 'digitalTransformationConsulting',
  '/business-intelligence-dashboards': 'businessIntelligence',
  '/predictive-analytics-machine-learning': 'predictiveAnalyticsML',
  '/social-media-marketing': 'socialMedia',
  '/seo-marketing': 'seo',
  '/artificial-intelligence': 'ai',
  '/ui-ux-design': 'uiux',
  '/website-development': 'webDevelopment',
  '/mobile-app-development': 'mobileAppDevelopment',
  '/data-science': 'dataScience',
  '/consulting': 'consulting',
  '/website-development/mern-stack': 'mernStack',
  '/website-development/mean-stack': 'meanStack',
  '/website-development/php/laravel': 'laravel',
  '/website-development/php/codeigniter': 'CodeIgniter',
  '/website-development/php/social-engine': 'SocialEngine',
  '/mobile-app-development/android': 'AndroidDevelopment',
  '/mobile-app-development/ios': 'IosDevelopment',
  '/mobile-app-development/react-native': 'ReactNative',
  '/machine-learning': 'machineLearning',
  '/quality-assurance': 'qualityAssurance',
  '/products': 'products',
};

const SITE_URL = 'https://www.glowingsoft.com';
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-home.webp`;

type SeoConfig = {
  title: string;
  description: string;
  canonical?: string;
  robots?: string;
};

const seoByPath: Record<string, SeoConfig> = {
  '/': {
    title: 'Fintech, Banking and Enterprise Software Development | Glowingsoft',
    description:
      'Glowingsoft builds secure digital banking, payment systems, and AI-powered enterprise software for financial institutions and growing enterprises.',
    canonical: `${SITE_URL}/`,
  },
  '/about-us': {
    title: 'About Us – Glowingsoft Technologies',
    description:
      'Learn about Glowingsoft Technologies — our mission, values, expert team, and the engineering discipline behind our fintech, banking, and enterprise software delivery.',
  },
  '/about': {
    title: 'About Us – Glowingsoft Technologies',
    description:
      'Learn about Glowingsoft Technologies — our mission, values, expert team, and the engineering discipline behind our fintech, banking, and enterprise software delivery.',
    canonical: `${SITE_URL}/about-us`,
  },
  '/services': {
    title: 'Services | Financial Software & AI Solutions | Glowingsoft',
    description:
      'Glowingsoft delivers financial software, enterprise platforms, AI automation, mobile apps, and digital transformation services for growing businesses.',
  },
  '/contact-us': {
    title: 'Contact Us – Get a Free Quote | Glowingsoft Technologies',
    description:
      'Contact Glowingsoft Technologies. Tell us about your project and our expert team will respond within one business day with a tailored solution.',
  },
  '/contact': {
    title: 'Contact Us – Get a Free Quote | Glowingsoft Technologies',
    description:
      'Contact Glowingsoft Technologies. Tell us about your project and our expert team will respond within one business day with a tailored solution.',
    canonical: `${SITE_URL}/contact-us`,
  },
  '/portfolio': {
    title: 'Portfolio – Our Work & Case Studies | Glowingsoft',
    description:
      "Browse Glowingsoft's portfolio of mobile apps, web platforms, and enterprise software delivered for clients across industries worldwide.",
  },
  '/products': {
    title: 'Our Products – Software Glowingsoft Has Built & Shipped | Glowingsoft',
    description:
      'Real, live software Glowingsoft has designed, built, and operates in production, from FinTech to enterprise tools to consumer apps.',
  },
  '/case-studies': {
    title: 'Case Studies – Our Work | Glowingsoft Technologies',
    description:
      "A closer look at how Glowingsoft has helped businesses turn ideas into successful, real-world products.",
  },
  '/case-studies/sombank-tplus-mobile-application': {
    title: 'SomBank T-PLUS Banking App Case Study | Glowingsoft',
    description:
      "See how Glowingsoft designed and built T-PLUS, SomBank's mobile banking app — from research and UX to a fully shipped fintech product.",
  },
  // TODO: remove robots override once the real Taibah AI case study content is written.
  '/case-studies/taibah-ai': {
    title: 'Taibah AI Case Study | Glowingsoft Technologies',
    description: 'Case study coming soon: how Glowingsoft built Taibah AI, a modern Islamic mobile application.',
    robots: 'noindex, follow',
  },
  '/careers': {
    title: 'Careers – Join Our Team | Glowingsoft Technologies',
    description:
      'Join the Glowingsoft team. Explore open roles in software development, design, and marketing. We hire talented people who love building great products.',
  },
  '/remote-team': {
    title: 'Remote Development Team – Hire Experts | Glowingsoft',
    description:
      'Build your dedicated remote development team with Glowingsoft. Hire experienced developers, designers, and QA engineers — flexible and cost-effective.',
  },
  '/staff-augmentation': {
    title: 'Staff Augmentation – Scale Your Team | Glowingsoft',
    description:
      'Scale your team instantly with Glowingsoft staff augmentation. Add senior developers, designers, and engineers — fast, flexible, and cost-effective.',
  },
  '/website-development': {
    title: 'Web Development – React, Node.js, Laravel | Glowingsoft',
    description:
      'Custom web development by Glowingsoft. We build fast, secure, scalable web apps using React, Next.js, Node.js, MERN, MEAN, Laravel, and more.',
  },
  '/mobile-app-development': {
    title: 'Mobile App Development – iOS & Android | Glowingsoft',
    description:
      'iOS and Android app development by Glowingsoft. We build high-performance native and cross-platform mobile apps that engage users and drive growth.',
  },
  '/ui-ux-design': {
    title: 'UI/UX Design Services – Intuitive Interfaces | Glowingsoft',
    description:
      'Professional UI/UX design services by Glowingsoft. We create intuitive, beautiful interfaces that improve user engagement and drive conversions.',
  },
  '/seo-marketing': {
    title: 'SEO Marketing Services – Rank Higher | Glowingsoft',
    description:
      'SEO services by Glowingsoft. Improve your search rankings with data-driven keyword strategy, on-page optimisation, and technical SEO audits that convert.',
  },
  '/social-media-marketing': {
    title: 'Social Media Marketing Services | Glowingsoft Technologies',
    description:
      'Social media marketing by Glowingsoft. Grow your brand on Instagram, Facebook, LinkedIn, and TikTok with data-driven strategies that deliver real results.',
  },
  '/artificial-intelligence': {
    title: 'AI Development Services | Glowingsoft Technologies',
    description:
      'AI development by Glowingsoft. Custom artificial intelligence solutions including NLP, computer vision, and intelligent automation built for your business.',
  },
  '/machine-learning': {
    title: 'Machine Learning Development Services | Glowingsoft',
    description:
      'Machine learning development by Glowingsoft. We build intelligent ML models that automate complex processes and create sustainable competitive advantages.',
  },
  '/data-science': {
    title: 'Data Science Services – Analytics & Insights | Glowingsoft',
    description:
      'Data science services by Glowingsoft. Unlock insights from your data with advanced analytics, visualisation, and predictive modelling built for your business.',
  },
  '/quality-assurance': {
    title: 'Quality Assurance & Software Testing Services | Glowingsoft',
    description:
      'Software QA and testing by Glowingsoft. We ensure your product is bug-free, performant, and launch-ready with manual and automated testing solutions.',
  },
  '/consulting': {
    title: 'Technology Consulting Services | Glowingsoft',
    description:
      'Technology consulting by Glowingsoft. We help businesses plan and execute digital transformation strategies that reduce costs and accelerate growth.',
  },
  '/website-development/mern-stack': {
    title: 'MERN Stack Development Services | Glowingsoft Technologies',
    description:
      'Expert MERN Stack development by Glowingsoft. We build scalable full-stack web applications using MongoDB, Express.js, React, and Node.js.',
  },
  '/website-development/mean-stack': {
    title: 'MEAN Stack Development Services | Glowingsoft Technologies',
    description:
      'MEAN Stack development by Glowingsoft. We build robust, enterprise-grade web applications with MongoDB, Express, Angular, and Node.js.',
  },
  '/website-development/php/laravel': {
    title: 'Laravel Development Services – PHP Web Apps | Glowingsoft',
    description:
      'Laravel development by Glowingsoft. We build secure, elegant PHP web applications and APIs with Laravel — delivered on time and on budget.',
  },
  '/website-development/php/codeigniter': {
    title: 'CodeIgniter Development Services | Glowingsoft',
    description:
      'CodeIgniter development by Glowingsoft. We build fast, lightweight PHP web applications for businesses that need speed, simplicity, and reliability.',
  },
  '/website-development/php/social-engine': {
    title: 'SocialEngine Development & Customisation | Glowingsoft',
    description:
      'SocialEngine development by Glowingsoft. We build, customise, and scale your SocialEngine-powered community platform with expert PHP developers.',
  },
  '/mobile-app-development/android': {
    title: 'Android App Development Services | Glowingsoft Technologies',
    description:
      'Android app development by Glowingsoft. We build high-quality native Android applications that are fast, secure, and loved by users on every device.',
  },
  '/mobile-app-development/ios': {
    title: 'iOS App Development Services – iPhone & iPad | Glowingsoft',
    description:
      'iOS app development by Glowingsoft. We create polished native iPhone and iPad apps that meet Apple standards and deliver exceptional user experiences.',
  },
  '/mobile-app-development/react-native': {
    title: 'React Native App Development – Cross-Platform | Glowingsoft',
    description:
      'React Native development by Glowingsoft. Build once, run on iOS and Android — we deliver cross-platform apps without sacrificing performance or quality.',
  },
  '/fintech-mobile-app-development': {
    title: 'FinTech & Banking App Development | Glowingsoft',
    description:
      'Secure FinTech mobile app development. We build digital banking, payment, wallet, and lending apps engineered for compliance and transaction volume.',
  },
  '/enterprise-software-development': {
    title: 'Enterprise Software Development | Glowingsoft',
    description:
      'Business platforms, customer portals, and internal systems that replace fragile spreadsheets with reliable, purpose-built software.',
  },
  '/mobile-platforms': {
    title: 'Mobile Platforms – Cross-Platform Apps | Glowingsoft',
    description:
      'Customer, employee, and enterprise apps on React Native — one codebase, native performance, built to scale across your organization.',
  },
  '/product-interface-design': {
    title: 'Product & Interface Design | Glowingsoft',
    description:
      'Trust-first interfaces for financial and enterprise products, optimized for clarity, compliance, and conversion.',
  },
  '/quality-assurance-reliability': {
    title: 'Quality Assurance & Reliability | Glowingsoft',
    description:
      'QA and reliability engineering for financial and enterprise systems. Rigorous testing built for transaction-critical products.',
  },
  '/digital-transformation-consulting': {
    title: 'Digital Transformation Consulting | Glowingsoft',
    description:
      'We help financial institutions and enterprises modernize legacy systems and plan de-risked migration roadmaps.',
  },
  '/business-intelligence-dashboards': {
    title: 'Business Intelligence & Analytics | Glowingsoft',
    description:
      'Transaction dashboards, revenue reporting, and executive analytics that turn operational data into decisions.',
  },
  '/predictive-analytics-machine-learning': {
    title: 'Predictive Analytics & Machine Learning | Glowingsoft',
    description:
      'Explainable ML for FinTech and enterprise — fraud detection, risk scoring, and predictive analytics deployed to production.',
  },
  '/ai-business-automation': {
    title: 'AI Business Automation | Glowingsoft',
    description:
      'AI assistants, workflow automation, and document processing that eliminate manual work for financial and operational teams.',
  },
  '/terms': {
    title: 'Terms & Conditions – Glowingsoft Technologies',
    description:
      'Read the Terms and Conditions governing the use of Glowingsoft Technologies services and website.',
    robots: 'noindex, follow',
  },
  '/privacy-policy': {
    title: 'Privacy Policy – Glowingsoft Technologies',
    description:
      'Read Glowingsoft Technologies Privacy Policy to understand how we collect, use, and protect your personal information.',
    robots: 'noindex, follow',
  },
};

const getSeoForPath = (pathname: string): SeoConfig => {
  if (seoByPath[pathname]) return seoByPath[pathname];

  if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    const post = getBlogPostBySlug(slug);
    if (post) {
      return {
        title: `${post.title} | Glowingsoft Technologies`,
        description: post.excerpt,
      };
    }
    return {
      title: 'Blog – Glowingsoft Technologies',
      description:
        'Insights, tutorials, and industry news from the Glowingsoft Technologies team on mobile apps, web development, AI, and digital growth.',
      robots: 'noindex, follow',
    };
  }

  if (pathname.startsWith('/products/')) {
    const product = getProductBySlug(pathname.slice('/products/'.length));
    if (product && !product.comingSoon && !product.externalUrl) {
      return {
        title: `${product.name} | Glowingsoft Technologies`,
        description: product.description,
      };
    }
    return {
      title: 'Products – Glowingsoft Technologies',
      description:
        'Real, live software Glowingsoft has designed, built, and operates in production.',
      robots: 'noindex, follow',
    };
  }

  if (pathname.startsWith('/case-study/')) {
    return {
      title: 'Case Study – Glowingsoft Technologies',
      description:
        'Read our in-depth case studies to see how Glowingsoft Technologies has helped businesses build and launch successful digital products.',
      robots: 'noindex, follow',
    };
  }

  if (pathname.startsWith('/job-details/')) {
    return {
      title: 'Job Details – Glowingsoft Technologies',
      description:
        'View this open role at Glowingsoft Technologies and apply today. We are always looking for talented developers, designers, and marketers.',
      robots: 'noindex, follow',
    };
  }

  return {
    title: 'Page Not Found – Glowingsoft Technologies',
    description:
      'The page you are looking for does not exist. Head back to the Glowingsoft homepage to explore our services.',
    robots: 'noindex, follow',
  };
};

// ── Per-page JSON-LD ─────────────────────────────────────────────────────────

type Breadcrumb = { name: string; item: string };

const breadcrumbsByPath: Record<string, Breadcrumb[]> = {
  '/about-us':                              [{ name: 'About Us', item: `${SITE_URL}/about-us` }],
  '/services':                              [{ name: 'Services', item: `${SITE_URL}/services` }],
  '/portfolio':                             [{ name: 'Portfolio', item: `${SITE_URL}/portfolio` }],
  '/products':                              [{ name: 'Products', item: `${SITE_URL}/products` }],
  '/case-studies':                           [{ name: 'Case Studies', item: `${SITE_URL}/case-studies` }],
  '/case-studies/sombank-tplus-mobile-application': [
    { name: 'Case Studies', item: `${SITE_URL}/case-studies` },
    { name: 'SomBank T-PLUS', item: `${SITE_URL}/case-studies/sombank-tplus-mobile-application` },
  ],
  '/contact-us':                            [{ name: 'Contact', item: `${SITE_URL}/contact-us` }],
  '/careers':                               [{ name: 'Careers', item: `${SITE_URL}/careers` }],
  '/remote-team':                           [{ name: 'Remote Team', item: `${SITE_URL}/remote-team` }],
  '/staff-augmentation':                    [{ name: 'Staff Augmentation', item: `${SITE_URL}/staff-augmentation` }],
  '/website-development':                   [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Web Development', item: `${SITE_URL}/website-development` }],
  '/mobile-app-development':                [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Mobile App Development', item: `${SITE_URL}/mobile-app-development` }],
  '/ui-ux-design':                          [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'UI/UX Design', item: `${SITE_URL}/ui-ux-design` }],
  '/seo-marketing':                         [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'SEO Marketing', item: `${SITE_URL}/seo-marketing` }],
  '/social-media-marketing':                [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Social Media Marketing', item: `${SITE_URL}/social-media-marketing` }],
  '/artificial-intelligence':               [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Artificial Intelligence', item: `${SITE_URL}/artificial-intelligence` }],
  '/machine-learning':                      [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Machine Learning', item: `${SITE_URL}/machine-learning` }],
  '/data-science':                          [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Data Science', item: `${SITE_URL}/data-science` }],
  '/quality-assurance':                     [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Quality Assurance', item: `${SITE_URL}/quality-assurance` }],
  '/consulting':                            [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Consulting', item: `${SITE_URL}/consulting` }],
  '/website-development/mern-stack':        [{ name: 'Web Development', item: `${SITE_URL}/website-development` }, { name: 'MERN Stack', item: `${SITE_URL}/website-development/mern-stack` }],
  '/website-development/mean-stack':        [{ name: 'Web Development', item: `${SITE_URL}/website-development` }, { name: 'MEAN Stack', item: `${SITE_URL}/website-development/mean-stack` }],
  '/website-development/php/laravel':       [{ name: 'Web Development', item: `${SITE_URL}/website-development` }, { name: 'Laravel', item: `${SITE_URL}/website-development/php/laravel` }],
  '/website-development/php/codeigniter':   [{ name: 'Web Development', item: `${SITE_URL}/website-development` }, { name: 'CodeIgniter', item: `${SITE_URL}/website-development/php/codeigniter` }],
  '/website-development/php/social-engine': [{ name: 'Web Development', item: `${SITE_URL}/website-development` }, { name: 'SocialEngine', item: `${SITE_URL}/website-development/php/social-engine` }],
  '/mobile-app-development/android':        [{ name: 'Mobile App Development', item: `${SITE_URL}/mobile-app-development` }, { name: 'Android', item: `${SITE_URL}/mobile-app-development/android` }],
  '/mobile-app-development/ios':            [{ name: 'Mobile App Development', item: `${SITE_URL}/mobile-app-development` }, { name: 'iOS', item: `${SITE_URL}/mobile-app-development/ios` }],
  '/mobile-app-development/react-native':   [{ name: 'Mobile App Development', item: `${SITE_URL}/mobile-app-development` }, { name: 'React Native', item: `${SITE_URL}/mobile-app-development/react-native` }],
  '/fintech-mobile-app-development':        [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Financial Mobile App Development', item: `${SITE_URL}/fintech-mobile-app-development` }],
  '/enterprise-software-development':       [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Enterprise Software', item: `${SITE_URL}/enterprise-software-development` }],
  '/mobile-platforms':                      [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Mobile Platforms', item: `${SITE_URL}/mobile-platforms` }],
  '/product-interface-design':              [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Product & Interface Design', item: `${SITE_URL}/product-interface-design` }],
  '/quality-assurance-reliability':         [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Quality Assurance & Reliability', item: `${SITE_URL}/quality-assurance-reliability` }],
  '/digital-transformation-consulting':     [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Digital Transformation Consulting', item: `${SITE_URL}/digital-transformation-consulting` }],
  '/business-intelligence-dashboards':      [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Business Intelligence', item: `${SITE_URL}/business-intelligence-dashboards` }],
  '/predictive-analytics-machine-learning': [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'Predictive Analytics & Machine Learning', item: `${SITE_URL}/predictive-analytics-machine-learning` }],
  '/ai-business-automation':                [{ name: 'Services', item: `${SITE_URL}/services` }, { name: 'AI Business Automation', item: `${SITE_URL}/ai-business-automation` }],
};

const SERVICE_PATHS = new Set([
  '/website-development', '/mobile-app-development', '/ui-ux-design',
  '/seo-marketing', '/social-media-marketing', '/artificial-intelligence',
  '/machine-learning', '/data-science', '/quality-assurance', '/consulting',
  '/website-development/mern-stack', '/website-development/mean-stack',
  '/website-development/php/laravel', '/website-development/php/codeigniter',
  '/website-development/php/social-engine',
  '/mobile-app-development/android', '/mobile-app-development/ios',
  '/mobile-app-development/react-native',
  '/fintech-mobile-app-development', '/enterprise-software-development',
  '/mobile-platforms', '/product-interface-design',
  '/quality-assurance-reliability', '/digital-transformation-consulting',
  '/business-intelligence-dashboards', '/predictive-analytics-machine-learning',
  '/ai-business-automation',
]);

const buildJsonLd = (pathname: string, seo: SeoConfig, canonical: string): object[] => {
  const schemas: object[] = [];

  let crumbs = breadcrumbsByPath[pathname];
  if (!crumbs && pathname.startsWith('/blog/')) {
    const post = getBlogPostBySlug(pathname.slice('/blog/'.length));
    if (post) {
      crumbs = [
        { name: 'Blog', item: `${SITE_URL}/remote-team` },
        { name: post.title, item: `${SITE_URL}${pathname}` },
      ];
    }
  }
  if (!crumbs && pathname.startsWith('/products/')) {
    const product = getProductBySlug(pathname.slice('/products/'.length));
    if (product && !product.comingSoon && !product.externalUrl) {
      crumbs = [
        { name: 'Products', item: `${SITE_URL}/products` },
        { name: product.name, item: `${SITE_URL}${pathname}` },
      ];
    }
  }
  if (crumbs) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        ...crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 2, name: c.name, item: c.item })),
      ],
    });
  }

  if (SERVICE_PATHS.has(pathname)) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: seo.title,
      description: seo.description,
      url: canonical,
      provider: {
        '@type': 'Organization',
        name: 'Glowingsoft Technologies',
        url: SITE_URL,
      },
      areaServed: 'Worldwide',
      serviceType: seo.title,
    });
  }

  const faqServiceKey = FAQ_SERVICE_KEY_BY_PATH[pathname];
  const productFaqs = pathname.startsWith('/products/') ? getProductBySlug(pathname.slice('/products/'.length))?.faqs : undefined;
  const faqs = productFaqs ?? (faqServiceKey ? serviceFAQData[faqServiceKey] : undefined);
  if (faqs?.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }

  if (pathname.startsWith('/products/')) {
    const product = getProductBySlug(pathname.slice('/products/'.length));
    if (product && !product.comingSoon && !product.externalUrl) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: product.name,
        description: product.description,
        image: product.image.startsWith('http') ? product.image : `${SITE_URL}${product.image}`,
        applicationCategory: product.tagline,
        url: canonical,
        brand: { '@type': 'Organization', name: 'Glowingsoft Technologies', url: SITE_URL },
      });
    }
  }

  if (pathname.startsWith('/blog/')) {
    const post = getBlogPostBySlug(pathname.slice('/blog/'.length));
    if (post) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        image: `${SITE_URL}${post.image.startsWith('/') ? post.image : `/${post.image}`}`,
        datePublished: post.date,
        author: { '@type': 'Organization', name: 'Glowingsoft Technologies' },
        publisher: { '@type': 'Organization', name: 'Glowingsoft Technologies', url: SITE_URL },
        mainEntityOfPage: canonical,
      });
    }
  }

  return schemas;
};

const setJsonLd = (schemas: object[]) => {
  let el = document.head.querySelector<HTMLScriptElement>('script[data-seo-jsonld]');
  if (schemas.length === 0) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.setAttribute('data-seo-jsonld', '');
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas);
};

const setMetaTag = (attribute: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};


const normalizePath = (pathname: string): string =>
  pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

const buildCanonical = (pathname: string, canonical?: string): string => {
  if (canonical) return canonical;
  return pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`;
};

export const SEO = () => {
  const { pathname: rawPathname } = useLocation();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const pathname = normalizePath(rawPathname);
      const seo = getSeoForPath(pathname);
      const canonical = buildCanonical(pathname, seo.canonical);

      document.title = seo.title;
      setCanonical(canonical);

      setMetaTag('name', 'description', seo.description);
      setMetaTag('name', 'robots', seo.robots ?? 'index, follow');
      setMetaTag(
        'name',
        'keywords',
        'financial software, enterprise software, digital banking, payment systems, AI business systems, fintech software, custom software development'
      );

      setMetaTag('property', 'og:type', 'website');
      setMetaTag('property', 'og:title', seo.title);
      setMetaTag('property', 'og:description', seo.description);
      setMetaTag('property', 'og:url', canonical);
      setMetaTag('property', 'og:image', DEFAULT_IMAGE);

      setMetaTag('name', 'twitter:card', 'summary_large_image');
      setMetaTag('name', 'twitter:title', seo.title);
      setMetaTag('name', 'twitter:description', seo.description);
      setMetaTag('name', 'twitter:image', DEFAULT_IMAGE);

      setJsonLd(buildJsonLd(pathname, seo, canonical));
    }, 0);

    return () => window.clearTimeout(timer);
  }, [rawPathname]);

  return null;
};
