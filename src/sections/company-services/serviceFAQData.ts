import type { FAQItem } from './ServiceFAQ';

export const serviceFAQData: Record<string, FAQItem[]> = {
  homepage: [
    {
      question: 'What kind of software does Glowingsoft build?',
      answer:
        'Glowingsoft builds digital banking platforms, financial infrastructure, enterprise software, customer portals, and AI-powered business systems for companies that need reliable, scalable technology.',
    },
    {
      question: 'Do you work with regulated or finance-focused businesses?',
      answer:
        'Yes. We regularly build products for financial institutions, fintech startups, and operationally complex businesses that need security, compliance discipline, and dependable engineering.',
    },
    {
      question: 'Can you help modernize legacy systems or improve internal operations?',
      answer:
        'Yes. We help businesses replace fragile legacy processes with software that improves visibility, automates repetitive work, and gives leadership better data for decisions.',
    },
    {
      question: 'How quickly can a project start?',
      answer:
        'Most projects begin with a discovery phase and can move into design or build quickly, depending on your goals, existing systems, and timeline requirements.',
    },
  ],
  enterpriseSoftware: [
    {
      question: 'Can you build a custom CRM instead of using off-the-shelf software like Salesforce or HubSpot?',
      answer:
        "Yes. Off-the-shelf CRMs are built for a generic sales process — when your process doesn't fit, you end up bending your team's workflow around the tool instead of the other way around. We build CRMs modeled on how your team actually sells, tracks, and closes deals.",
    },
    {
      question: 'Do you build ERP systems, or only smaller internal tools?',
      answer:
        'We build both, and everything in between — from a single admin dashboard to a full ERP connecting inventory, finance, procurement, and operations into one system. The scope is driven by what your business actually needs, not a fixed package size.',
    },
    {
      question: 'Can you build an admin dashboard that integrates with our existing systems?',
      answer:
        'Yes. Most admin dashboards we build connect to existing databases, APIs, or third-party tools your business already runs on — we design around your existing systems rather than asking you to replace everything at once.',
    },
    {
      question: 'How do you handle user roles and permissions in enterprise software?',
      answer:
        "Role-based access control is standard in everything we build — different user types (admin, manager, staff, customer) see and can do only what's appropriate for their role, with audit logging on sensitive actions.",
    },
    {
      question: 'Can you migrate us from spreadsheets or a legacy system to a proper platform?',
      answer:
        "Yes — this is one of the most common projects we take on. We plan the migration to protect your existing data and minimize disruption to operations that depend on the system you're replacing, rather than a risky all-at-once cutover.",
    },
    {
      question: 'What\'s a typical timeline for a custom CRM or ERP build?',
      answer:
        'A focused admin dashboard or CRM typically takes 6-10 weeks for a first production version. A full ERP spanning multiple business functions is a longer, phased engagement — we scope and sequence it so you get working software incrementally, not just at the very end.',
    },
  ],
  aiBusinessAutomation: [
    {
      question: 'Can Glowingsoft automate document processing and data entry?',
      answer:
        'Yes. We build AI-powered document processing pipelines that read, extract, and classify data from invoices, statements, applications, and KYC forms — turning manual data entry into an automated workflow with human review built in for low-confidence cases.',
    },
    {
      question: 'Do you build custom workflows with tools like n8n, Zapier, or Make?',
      answer:
        "We do. We use whichever workflow platform fits your existing stack — n8n, Zapier, Make, or Microsoft Power Automate — and connect it to custom AI models where off-the-shelf automation isn't enough.",
    },
    {
      question: 'Can AI automation integrate with our existing CRM, ERP, or internal systems?',
      answer:
        'Yes. Our automation integrates directly into the tools your team already uses — Salesforce, Slack, Zendesk, Google Workspace, or a custom internal system — through APIs and webhooks, so there is no new tool for your team to learn.',
    },
    {
      question: 'How do you handle human oversight on automated decisions?',
      answer:
        'We design automation with human-in-the-loop review for high-stakes or low-confidence decisions, so your team stays in control of the calls that need judgment while AI handles the repetitive volume.',
    },
    {
      question: "What's a typical timeline to deploy an AI automation workflow?",
      answer:
        'A single, well-defined workflow (like document processing or an approval pipeline) typically takes 3-6 weeks from discovery to production, depending on integration complexity and how much historical data is available for training or tuning.',
    },
    {
      question: 'Is this suitable for financial or compliance-sensitive workflows?',
      answer:
        'Yes — this is where we spend most of our time. We build automation with audit logs, human review gates, and explainable decision points, so it holds up under compliance review, not just day-to-day operation.',
    },
  ],
  fintechMobileApp: [
    {
      question: 'Can you build a mobile banking app that meets compliance requirements?',
      answer:
        'Yes. We build mobile banking, payment, and lending apps with the security architecture, audit logging, and compliance discipline regulated financial products require — from KYC/onboarding flows to encrypted transaction handling.',
    },
    {
      question: 'Do you integrate with existing banking cores or payment processors?',
      answer:
        'Yes. We regularly integrate with payment gateways like Stripe and PayPal, bank APIs, and open banking platforms, as well as custom core banking systems — connecting your app to the infrastructure you already run on.',
    },
    {
      question: 'iOS, Android, or both?',
      answer:
        "We build native iOS and Android apps as well as cross-platform apps with React Native, depending on your performance requirements, timeline, and budget — we'll recommend the right approach for a financial product specifically.",
    },
    {
      question: 'How do you handle security for apps that move real money?',
      answer:
        'Every financial app we build includes secure authentication (biometrics, MFA), encryption at rest and in transit, and audit logging on sensitive actions — reviewed against the threat model appropriate for a product handling real transactions.',
    },
    {
      question: "What's a typical timeline for a fintech mobile app?",
      answer:
        'A focused MVP covering a single core flow like payments or lending typically takes 10-14 weeks. A full digital banking app with multiple flows is a longer, phased engagement, sequenced so you get a working, testable product early.',
    },
  ],
  mobilePlatforms: [
    {
      question: "What's the difference between this and your Financial Mobile Apps service?",
      answer:
        'Financial Mobile Apps is for FinTech-specific banking, payment, and lending products. Mobile Platforms covers the broader case — customer, employee, and internal operations apps across any industry, built with React Native for one codebase across iOS and Android.',
    },
    {
      question: 'Why React Native instead of separate native apps?',
      answer:
        "One codebase reaches both platforms faster and is cheaper to maintain long-term, while still delivering native performance for the vast majority of business apps. We'll flag it upfront on the rare occasion your app genuinely needs fully native development instead.",
    },
    {
      question: 'Can you build apps for internal or employee use, not just customers?',
      answer:
        'Yes — a large share of our mobile work is internal tools: field-team apps, operations dashboards, and employee portals. We design for real adoption, not just installs, since an internal app nobody opens is a wasted investment.',
    },
    {
      question: 'Do you support offline functionality and device integrations?',
      answer:
        'Yes. We build offline-first data sync, camera and scanner integrations, push notifications, and other native device capabilities into React Native apps where the use case calls for it.',
    },
    {
      question: 'Can you manage a whole portfolio of apps, not just one?',
      answer:
        'Yes. We think in terms of your overall app portfolio — customer apps, employee tools, and operational dashboards — and architect for consistency and shared components across them, not just a one-off build.',
    },
  ],
  productInterfaceDesign: [
    {
      question: 'Do you design the UI, or also do the UX research?',
      answer:
        'Both. We start with real user research — for financial products, understanding how people build trust and make money decisions; for enterprise products, understanding existing workflows — before any screens get designed.',
    },
    {
      question: "Can you redesign a product that's already built?",
      answer:
        'Yes — redesigning a confusing existing product is one of our most common engagements. We start with a design audit to identify where users are losing trust or getting stuck, then rebuild around what the data shows.',
    },
    {
      question: 'Do you build full design systems, or just individual screens?',
      answer:
        "We build component-based design systems that stay consistent across your product as it grows — including error states, empty states, and edge cases — so design doesn't become inconsistent as new screens get added.",
    },
    {
      question: 'How do you handle accessibility and compliance in design?',
      answer:
        'Accessibility and audit-friendly documentation are part of our process from the start for financial and enterprise clients, not something bolted on before launch.',
    },
    {
      question: 'What do we get at the end of a design engagement?',
      answer:
        'A complete handoff package — research findings, a component-based design system, and developer-ready specs — so engineering never has to guess what a screen should do.',
    },
  ],
  qualityAssuranceReliability: [
    {
      question: 'Do you do manual testing, automated testing, or both?',
      answer:
        "Both. We run manual, automated regression, integration, performance, and security testing depending on your product's risk profile — with particular attention to transaction integrity and failure-state handling for financial and enterprise systems.",
    },
    {
      question: "Can you test an app that's already in production?",
      answer:
        "Yes. We regularly take over QA for live products — auditing existing test coverage, filling gaps around the highest-risk flows, and setting up regression suites so future releases don't reintroduce old bugs.",
    },
    {
      question: 'Do you provide dedicated QA engineers or a full embedded team?',
      answer:
        'Both, depending on your release cadence. We offer flexible engagements from dedicated QA support to a full embedded QA team integrated into your development lifecycle.',
    },
    {
      question: 'What kinds of systems do you specialize in testing?',
      answer:
        'We focus on transaction-critical and compliance-sensitive systems — payment flows, banking apps, enterprise platforms — where a missed bug has real financial or operational consequences, not just a cosmetic bug.',
    },
    {
      question: 'Do you provide audit-ready reporting?',
      answer:
        'Yes. Our bug tracking and QA reporting is built to be clear and audit-ready for compliance and engineering teams alike, not just a raw list of tickets.',
    },
  ],
  digitalTransformationConsulting: [
    {
      question: 'We have a legacy system nobody wants to touch — where do you start?',
      answer:
        'With an audit — we map your existing system, identify the highest-risk dependencies, and build a modernization plan that sequences change without disrupting the operations that depend on it today.',
    },
    {
      question: 'Can you help us plan a migration without doing the actual development?',
      answer:
        'Yes. Consulting engagements can be scoped as strategy and roadmapping only, or paired with our development team for full execution — depending on whether you have an internal team ready to build.',
    },
    {
      question: 'How do you avoid downtime during a core system migration?',
      answer:
        'We plan migrations around what could go wrong first — data loss, downtime, compliance gaps — sequencing the cutover in stages that protect uptime and data integrity rather than a risky all-at-once switch.',
    },
    {
      question: 'Do you work with our compliance and operations teams, not just engineering?',
      answer:
        'Yes. For regulated environments, we work directly with compliance and operations stakeholders throughout, so the roadmap respects audit requirements and change-management constraints, not just technical feasibility.',
    },
    {
      question: "What's the output of a Digital Transformation Consulting engagement?",
      answer:
        'A concrete, sequenced technology roadmap with clear milestones — not a theoretical strategy deck — that your team or ours can execute against.',
    },
  ],
  businessIntelligence: [
    {
      question: 'We have data everywhere but no useful reporting — where do you start?',
      answer:
        'We start with your leadership team, not your data — identifying the decisions they actually need to make, then building the dashboards and pipelines that support those decisions specifically.',
    },
    {
      question: 'Can you build dashboards on top of our existing systems?',
      answer:
        'Yes. Most BI work we do connects to existing databases, transaction systems, or third-party tools — we design around your existing data infrastructure rather than requiring a rebuild.',
    },
    {
      question: 'How do you make sure the numbers in a dashboard are actually correct?',
      answer:
        "We build reporting pipelines with traceable data lineage, so every number on a dashboard can be explained and audited — a dashboard that's wrong is worse than no dashboard at all.",
    },
    {
      question: 'Do you build for executives or for analysts?',
      answer:
        'Both, but with different goals — executive dashboards are built for clarity and fast decisions, while analyst-facing views support deeper exploration. We design each for how it will actually be used.',
    },
    {
      question: 'Can this scale as our transaction volume grows?',
      answer:
        'Yes. We design data architecture with the governance and access controls needed to stay accurate and performant as your transaction volume and reporting needs grow.',
    },
  ],
  predictiveAnalyticsML: [
    {
      question: 'What kinds of use cases do you build ML models for?',
      answer:
        'Fraud detection, risk scoring, churn prediction, and personalization are our most common use cases — all grounded in your real transaction data and regulatory environment, not generic off-the-shelf models.',
    },
    {
      question: 'Can your models be explained to auditors or regulators?',
      answer:
        "Yes — for financial and enterprise use cases, we prioritize explainability alongside accuracy, since a model that can't be justified to an auditor is a model that can't ship in a regulated environment.",
    },
    {
      question: 'Do you just build models, or also deploy and maintain them?',
      answer:
        'We handle the full lifecycle — data preparation, training, validation, production deployment, and ongoing monitoring — including retraining pipelines and alerting to catch model drift before it affects real decisions.',
    },
    {
      question: "We don't have a data science team — can you still help?",
      answer:
        'Yes. We work with clients at every stage, from validating your first ML use case to scaling models across the organization — our consulting model adapts to your current data maturity.',
    },
    {
      question: 'How is this different from your AI Business Automation service?',
      answer:
        'AI Business Automation focuses on workflow automation and document processing. Predictive Analytics & ML focuses specifically on models that forecast outcomes — risk, fraud, churn — from your historical data.',
    },
  ],
  socialMedia: [
    {
      question: 'Which platforms do you manage?',
      answer:
        'We work across Instagram, Facebook, LinkedIn, TikTok, and Twitter/X — either platform-specific campaigns or an integrated cross-channel strategy, depending on where your audience actually is.',
    },
    {
      question: 'Do you create the content, or just manage posting?',
      answer:
        'We handle the full lifecycle — strategy, content creation (design, copy, video), posting, community management, and performance reporting — not just a content calendar.',
    },
    {
      question: 'How do you measure success beyond likes and followers?',
      answer:
        "We focus on outcomes that matter to your business — leads, conversions, and measurable engagement — using real-time analytics to continually refine what's working, not vanity metrics.",
    },
    {
      question: 'Can you run paid social ads as well as organic content?',
      answer:
        'Yes. We manage both organic content and paid campaigns, using targeting and creative testing to turn ad spend into leads and sales, not just impressions.',
    },
    {
      question: 'Is this suitable for a B2B or enterprise brand, not just consumer brands?',
      answer:
        'Yes. We tailor strategy to your audience — B2B brands on LinkedIn need a different approach than consumer brands on Instagram, and we build the strategy around that difference.',
    },
  ],
  seo: [
    {
      question: 'How long does it take to see results from SEO?',
      answer:
        'Technical fixes can show impact within weeks, but meaningful organic growth typically takes 3-6 months as content and authority compound — we prioritize sustainable, durable rankings over short-lived spikes.',
    },
    {
      question: 'Do you focus on technical SEO, content, or both?',
      answer:
        'Both — we run full-stack technical audits (crawl health, Core Web Vitals, schema, internal linking) alongside intent-led content and topic cluster strategy, since neither works well without the other.',
    },
    {
      question: 'How do you decide which keywords to target?',
      answer:
        'We use semantic keyword modeling and competitive gap analysis mapped to your actual buyer journey — prioritizing search intent and commercial value over vanity search volume.',
    },
    {
      question: 'Do you provide reporting we can actually understand?',
      answer:
        'Yes. You get clear KPI dashboards covering visibility, CTR, and conversion impact — built for data-backed prioritization, not just a wall of ranking numbers.',
    },
    {
      question: "Can you fix a site that's losing traffic, not just grow a new one?",
      answer:
        'Yes. Recovery audits — identifying what changed, whether an algorithm update, technical regression, or lost backlinks — are a core part of our work, alongside net-new growth strategy.',
    },
  ],
  ai: [
    {
      question: 'What kind of AI services do you offer?',
      answer:
        'We build custom AI solutions including natural language processing, computer vision, predictive analytics, and intelligent process automation — scoped around a specific business use case rather than AI for its own sake.',
    },
    {
      question: 'Do you help with AI strategy, or just development?',
      answer:
        'Both. We offer end-to-end AI consulting — from defining a clear use case and validating feasibility to designing a scalable roadmap and building the production system itself.',
    },
    {
      question: 'Can you train custom models, or do you only integrate existing AI APIs?',
      answer:
        'Both, depending on the use case. For many business problems, integrating and fine-tuning existing models like LLMs or vision APIs is faster and more cost-effective; for others, we train custom models on your data when off-the-shelf solutions fall short.',
    },
    {
      question: 'How do you measure ROI on an AI initiative?',
      answer:
        'We tie every AI roadmap to a specific business outcome — reduced manual work, faster decisions, improved accuracy — and define success metrics upfront, so ROI is measurable rather than assumed.',
    },
    {
      question: "We don't have technical AI expertise in-house — can you still help?",
      answer:
        'Yes. Most of our AI consulting clients start exactly there — we translate the business problem into a validated AI use case and a realistic roadmap, no in-house data science team required upfront.',
    },
  ],
  uiux: [
    {
      question: 'Do you offer graphic design too, or just UI/UX?',
      answer:
        'Both — the service covers UI/UX design alongside graphic design work like branding assets and marketing visuals, so your product interfaces and brand visuals stay consistent under one team.',
    },
    {
      question: "What's included in your design process?",
      answer:
        'User research and journey mapping, low-to-high fidelity wireframes and prototypes, visual design, and usability testing before anything ships — so decisions are validated with real users, not just internal opinion.',
    },
    {
      question: 'Can you design for an existing product, or only new builds?',
      answer:
        'Both. We regularly refresh existing platforms as well as design new products from scratch — either way we start by understanding your current users and brand before changing anything.',
    },
    {
      question: 'Do you provide developer-ready handoff assets?',
      answer:
        'Yes. Every engagement includes handoff-ready assets and specs, so your development team has exactly what they need without back-and-forth clarification.',
    },
    {
      question: 'How do you make sure the design actually improves conversions?',
      answer:
        'We treat design as a business tool, not just visuals — every interface element is optimized against engagement and conversion goals, and validated with usability testing before launch.',
    },
  ],
  webDevelopment: [
    {
      question: 'What tech stack do you build with?',
      answer:
        "Primarily React, Next.js, Node.js, and Laravel for frontend and backend — we'll recommend the stack that fits your project's scale, timeline, and existing systems rather than a one-size-fits-all default.",
    },
    {
      question: 'Do you build custom web apps, or just marketing websites?',
      answer:
        'Both — from corporate marketing sites to dynamic web portals and full web applications with custom backends, APIs, and databases.',
    },
    {
      question: 'Is SEO handled as part of development, or is it separate?',
      answer:
        'Core technical SEO — clean architecture, fast load times, semantic markup — is built in from the start of every project, since retrofitting it later is much harder. Dedicated SEO strategy and content work is a separate service if you need ongoing ranking support.',
    },
    {
      question: 'How do you handle testing before launch?',
      answer:
        'Every project goes through QA testing across browsers and devices, plus performance and security tuning, before it goes live — not just a final click-through.',
    },
    {
      question: 'Can you take over and maintain an existing website, not just build new ones?',
      answer:
        "Yes. We regularly take over existing codebases — auditing what's there, fixing what's fragile, and maintaining or extending it going forward.",
    },
  ],
  mobileAppDevelopment: [
    {
      question: 'Native, cross-platform, or both?',
      answer:
        'Both — native iOS and Android when you need maximum platform-specific performance, or cross-platform with React Native or Flutter when one codebase and faster time-to-market matter more.',
    },
    {
      question: 'Do you handle App Store and Google Play submission?',
      answer:
        'Yes. We handle testing, optimization, debugging, and the full submission and deployment process for both stores as part of the engagement.',
    },
    {
      question: 'Can you build both the mobile app and its backend?',
      answer:
        "Yes. We build the full stack — mobile frontend, APIs, and backend infrastructure — so the app isn't left waiting on a separate backend team.",
    },
    {
      question: 'What if we already have a partially built app?',
      answer:
        'We regularly pick up existing codebases — auditing the current state, fixing architectural issues, and continuing development rather than starting over unnecessarily.',
    },
    {
      question: "How do you ensure the app actually gets used after launch, not just downloaded?",
      answer:
        'We design around engagement and retention from the start — intuitive onboarding, clear in-app flows, and UX decisions aimed at turning installs into active users, not just download numbers.',
    },
  ],
  dataScience: [
    {
      question: "What's the difference between this and your Business Intelligence service?",
      answer:
        'Business Intelligence focuses on dashboards and reporting for decisions leadership makes today. Data Science goes further — predictive modeling, deeper statistical analysis, and building the data foundation for future AI/ML initiatives.',
    },
    {
      question: 'Do we need clean, organized data before starting?',
      answer:
        'No — data assessment and cleanup is usually the first phase of the engagement. We evaluate your current data landscape and account for gaps as part of the roadmap, not as a blocker before we can start.',
    },
    {
      question: 'Can you build predictive models as part of this, or is that separate?',
      answer:
        'Yes, predictive model development is part of our data science work — from MVP models to full production deployment, depending on how mature your data initiative is.',
    },
    {
      question: 'Do you work with our existing data infrastructure and tools?',
      answer:
        'Yes. We assess your current data environment and technology stack first, and build strategies that work with what you already have rather than requiring a full replacement.',
    },
    {
      question: 'What does a typical engagement produce?',
      answer:
        'A data strategy grounded in your actual business goals — prioritized use cases, a roadmap from discovery to deployment, and, where applicable, working models — not just a slide deck of recommendations.',
    },
  ],
  consulting: [
    {
      question: 'What kind of consulting do you offer — technical, business, or both?',
      answer:
        'Both. We advise on product strategy, market positioning, and business decisions alongside the technical architecture and roadmap needed to execute them — so strategy and execution stay connected.',
    },
    {
      question: 'Can you help validate an idea before we commit to building it?',
      answer:
        'Yes. Market research and product discovery are core parts of our consulting work — assessing risk and opportunity before you invest in a full build.',
    },
    {
      question: 'Do you only work with startups, or also established businesses?',
      answer:
        "Both. We work with startups validating a first product and established businesses planning their next phase of growth — the engagement scope adapts to your stage.",
    },
    {
      question: 'Is this a one-time engagement or ongoing?',
      answer:
        'Either. Some clients need a focused strategy sprint with a clear roadmap; others keep us on as an ongoing extension of their team as priorities evolve. We scope it to what you actually need.',
    },
    {
      question: 'What do we walk away with after a consulting engagement?',
      answer:
        'A concrete, prioritized roadmap tied to measurable business outcomes — not just a strategy document, but a plan your team, or ours, can actually execute against.',
    },
  ],
  mernStack: [
    {
      question: 'Why choose MERN over other stacks?',
      answer:
        'MERN (MongoDB, Express, React, Node.js) uses JavaScript across the entire stack, which speeds up development, simplifies hiring, and makes it easier to share code and logic between frontend and backend.',
    },
    {
      question: 'Do you build the database schema and API as well as the frontend?',
      answer:
        'Yes — we handle full-stack MERN development: MongoDB schema design, Express/Node.js APIs, and the React frontend, so nothing gets handed off between disconnected teams.',
    },
    {
      question: 'Is MERN suitable for large-scale or enterprise applications?',
      answer:
        'Yes. MERN scales well for both fast-moving startups and enterprise-grade platforms — we architect the database and API layer with your expected transaction and data volume in mind from the start.',
    },
    {
      question: 'Can you build Progressive Web Apps or SPAs with MERN?',
      answer:
        'Yes — Progressive Web Apps and Single Page Applications are a core part of our MERN work, giving you app-like performance without a separate native build.',
    },
    {
      question: 'What if we already have a MERN app that needs new features or fixes?',
      answer:
        'We regularly take over existing MERN codebases — auditing the current architecture and continuing development rather than requiring a rebuild.',
    },
  ],
  meanStack: [
    {
      question: 'Why MEAN instead of MERN?',
      answer:
        "MEAN uses Angular instead of React for the frontend — a good fit if your team already has Angular experience or your project needs Angular's more opinionated, structured framework for large enterprise applications.",
    },
    {
      question: 'Do you build real-time features, like live dashboards or chat?',
      answer:
        'Yes. Real-time web applications and dashboards are one of our core MEAN use cases, using Node.js and Express for the real-time backend layer.',
    },
    {
      question: 'Can you migrate an existing Angular app to a full MEAN stack?',
      answer:
        'Yes — we regularly extend existing Angular frontends with a new Node.js/Express/MongoDB backend, or migrate legacy backends to MEAN.',
    },
    {
      question: 'Is MongoDB the right database choice for our use case?',
      answer:
        "We'll assess that as part of the engagement — MongoDB's flexibility suits many applications well, but if your data is more relational, we'll advise on that upfront rather than force-fitting MEAN.",
    },
    {
      question: "What's included in a MEAN stack engagement?",
      answer:
        'Full-stack development — Angular frontend, Node.js/Express backend, MongoDB database design, plus API integration and cloud deployment.',
    },
  ],
  laravel: [
    {
      question: 'Why Laravel over other PHP frameworks?',
      answer:
        "Laravel offers a mature ecosystem, built-in security features, and clean architecture that speeds up development for everything from APIs to full business platforms — it's our default recommendation for serious PHP projects.",
    },
    {
      question: 'Can you build e-commerce or marketplace platforms with Laravel?',
      answer:
        'Yes. E-commerce platforms and marketplace solutions are a core part of our Laravel work, including payment integration and multi-vendor logic where needed.',
    },
    {
      question: 'Can you migrate our legacy PHP application to Laravel?',
      answer:
        'Yes. Migration from legacy systems to Laravel is one of our common engagements — we assess your current codebase and plan a migration that protects your existing data and functionality.',
    },
    {
      question: 'Do you build custom CMS or CRM systems in Laravel?',
      answer:
        "Yes — Laravel CMS and CRM development is part of our service, built around your actual content or customer workflows rather than a generic off-the-shelf package.",
    },
    {
      question: 'How do you handle authentication and authorization for sensitive applications?',
      answer:
        "We build secure, role-based authentication and authorization systems using Laravel's built-in security tooling, tailored to your access control requirements.",
    },
  ],
  CodeIgniter: [
    {
      question: 'Why choose CodeIgniter over Laravel?',
      answer:
        'CodeIgniter is lighter weight with less overhead, which makes it a strong choice for simpler applications, smaller sites, or businesses that need fast, budget-conscious development without sacrificing structure.',
    },
    {
      question: 'Can you migrate a Core PHP application to CodeIgniter?',
      answer:
        "Yes — migration from Core PHP or other frameworks to CodeIgniter's MVC structure is a common engagement, giving your codebase better organization and maintainability going forward.",
    },
    {
      question: 'Do you build eCommerce sites with CodeIgniter?',
      answer:
        'Yes. CodeIgniter eCommerce and CMS development is part of our service, built lightweight and fast without unnecessary framework overhead.',
    },
    {
      question: 'Can you build custom plugins or modules for an existing CodeIgniter app?',
      answer:
        'Yes — CodeIgniter plugin and module development is something we regularly do for clients extending an existing application rather than starting over.',
    },
    {
      question: 'Is CodeIgniter still a good choice for a new project today?',
      answer:
        "For the right use case — smaller applications, tighter budgets, or teams wanting a lightweight framework — yes. We'll tell you honestly if your project would be better served by Laravel or another stack instead.",
    },
  ],
  SocialEngine: [
    {
      question: 'What is SocialEngine, and who is it for?',
      answer:
        'SocialEngine is a PHP-based social networking framework for building your own community platform — niche forums, professional networks, or brand communities — with full control over design and features.',
    },
    {
      question: "Can you build custom plugins for features SocialEngine doesn't support out of the box?",
      answer:
        "Yes. Custom plugin and module development is one of our core SocialEngine services, extending the platform's default capabilities to match your specific community needs.",
    },
    {
      question: 'Can you integrate chat or payment features into a SocialEngine platform?',
      answer:
        'Yes — third-party API integration, including chat and payment systems, is part of our SocialEngine work.',
    },
    {
      question: 'Can you take over and upgrade an existing SocialEngine platform?',
      answer:
        'Yes. SocialEngine migration, upgrades, and maintenance are things we regularly handle for platforms already live and in need of modernization or new features.',
    },
    {
      question: 'How do you handle theme and UI customization?',
      answer:
        'We offer full theme customization and responsive redesign, so your community platform reflects your brand rather than looking like a default install.',
    },
  ],
  AndroidDevelopment: [
    {
      question: 'What technologies do you use for Android development?',
      answer:
        'We build with Kotlin, Java, and Jetpack — the current standard toolset for modern, reliable Android apps.',
    },
    {
      question: 'Do you build native Android apps, or only cross-platform?',
      answer:
        'We build native Android apps when platform-specific performance matters most, and can recommend cross-platform React Native when a shared codebase with iOS makes more sense for your budget and timeline.',
    },
    {
      question: 'Can you build FinTech features into an Android app?',
      answer:
        'Yes — FinTech-specific Android development, including secure transaction handling, is part of our service offering.',
    },
    {
      question: 'Do you handle Google Play Store submission and approval?',
      answer:
        'Yes. We handle testing, optimization, debugging, and the full Google Play submission process as part of the engagement.',
    },
    {
      question: 'Can you build real-time features like chat, streaming, or GPS tracking?',
      answer:
        'Yes — real-time apps involving chat, streaming, or GPS tracking are part of our regular Android work.',
    },
  ],
  IosDevelopment: [
    {
      question: 'Do you build native iOS apps, or only cross-platform for iOS?',
      answer:
        'We build native iOS apps using Swift when you need the deepest platform integration and performance, and cross-platform apps with React Native when a shared codebase with Android is the priority.',
    },
    {
      question: 'Do you handle Apple App Store submission and review?',
      answer:
        'Yes. We handle testing, optimization, and the full App Store submission and review process as part of the engagement.',
    },
    {
      question: 'Can you build an iOS app that integrates with Apple-specific features, like Face ID or Apple Pay?',
      answer:
        'Yes — native device integrations including biometric authentication and Apple Pay are things we build into iOS apps when the use case calls for them.',
    },
    {
      question: 'How do you ensure performance and stability before launch?',
      answer:
        'Every app undergoes rigorous QA testing on real devices before release, covering performance, speed, and usability, not just simulator testing.',
    },
    {
      question: 'Can you take over an existing iOS app for new features or a redesign?',
      answer:
        'Yes. We regularly pick up existing iOS codebases — auditing the current state and continuing development or executing a redesign.',
    },
  ],
  ReactNative: [
    {
      question: 'What are the benefits of React Native over building separate native apps?',
      answer:
        'One codebase reaches both iOS and Android, cutting development time and cost while still delivering near-native performance for the vast majority of app use cases.',
    },
    {
      question: 'Will a React Native app feel as good as a native app?',
      answer:
        "For most business apps, yes — React Native renders real native UI components, not a web view, so the difference is negligible for typical app experiences. We'll flag it upfront on the rare occasion your app needs fully native development instead.",
    },
    {
      question: "Can you add native modules for features React Native doesn't support by default?",
      answer:
        "Yes — we write custom native modules in Swift or Kotlin when a specific device feature isn't covered by React Native's ecosystem, without giving up the shared-codebase benefit elsewhere.",
    },
    {
      question: 'Do you handle both App Store and Google Play submission for a React Native app?',
      answer:
        'Yes. We handle testing, optimization, and deployment to both stores as part of the engagement, from a single codebase.',
    },
    {
      question: 'Can you migrate an existing native iOS or Android app to React Native?',
      answer:
        'Yes — we assess your existing app and plan a migration path, either as a full rewrite or an incremental adoption, depending on your timeline and risk tolerance.',
    },
  ],
  machineLearning: [
    {
      question: "What's the difference between this and your Predictive Analytics & ML service?",
      answer:
        'Predictive Analytics & ML is scoped specifically to financial and enterprise use cases like fraud detection and risk scoring. This service covers broader machine learning consulting and strategy — helping any business define, validate, and roadmap ML initiatives, not just financial ones.',
    },
    {
      question: 'Do you build the models, or just advise on strategy?',
      answer:
        'Both. We start with strategy and use-case validation, then carry through to hands-on model development — data preparation, feature engineering, training, and evaluation — not just a recommendations deck.',
    },
    {
      question: "We're new to ML — where should we start?",
      answer:
        "With a use-case validation phase. We help you identify where ML would actually move the needle for your business, then scope a realistic MVP model before committing to a larger rollout.",
    },
    {
      question: 'Can you help us go from a prototype model to production?',
      answer:
        'Yes. Taking a model from prototype to a scalable, production-ready deployment is a core part of our engagement, not just proof-of-concept work.',
    },
    {
      question: "How do you make sure a model actually delivers business value, not just accuracy?",
      answer:
        "We tie every model back to a specific business outcome — efficiency, accuracy, ROI — defined upfront, so success is measured against real impact, not just an accuracy score in isolation.",
    },
  ],
  qualityAssurance: [
    {
      question: "What's the difference between this and your Quality Assurance & Reliability service?",
      answer:
        'Quality Assurance & Reliability is scoped to transaction-critical, compliance-heavy financial and enterprise systems. This service covers general QA and testing for any web, mobile, or enterprise product — same rigor, broader scope.',
    },
    {
      question: 'Do you offer manual testing, automated testing, or both?',
      answer:
        'Both. We run functional, UI/UX, regression, integration, performance, and security testing — manually and through automated frameworks — depending on what your release cadence needs.',
    },
    {
      question: 'Can you test across web, mobile, and desktop?',
      answer:
        'Yes. We cover all major platforms to ensure a consistent experience for your users no matter which device or browser they’re on.',
    },
    {
      question: 'Do you provide a dedicated QA engineer, or a full team?',
      answer:
        'Both, depending on your project size — we offer flexible engagements from dedicated QA support to a full embedded QA team.',
    },
    {
      question: 'Can you test an existing product, not just new builds?',
      answer:
        "Yes. We regularly take over QA for live products — assessing current test coverage and closing gaps before they turn into bugs your users find first.",
    },
  ],
  products: [
    {
      question: 'Can we license or use one of these products for our own business?',
      answer:
        "Some of these, like Glowingify, are built for our own internal use, but we're open to discussing licensing or white-label arrangements case by case. Reach out and we'll tell you what's realistic for the specific product you're interested in.",
    },
    {
      question: 'Can you build something similar to one of these for us?',
      answer:
        "Yes. These products are proof of what our team can ship in production, not just portfolio pieces. If you want similar functionality built specifically for your business, that's exactly the kind of custom development work we do.",
    },
    {
      question: 'Are these products actively maintained, or just old demos?',
      answer:
        'Actively maintained. Glowingify, for example, is our own production admin platform that we run and update ourselves, not a shelved prototype.',
    },
    {
      question: 'How is a "product" here different from the case studies in your portfolio?',
      answer:
        "Case studies are work we built for clients. Products here are software Glowingsoft itself owns and operates: we're not just describing the work, we're actively running it.",
    },
    {
      question: 'Can we get a demo of one of these products?',
      answer:
        'Yes. Reach out and we can walk you through a live demo of any product marked as available, so you can see the real thing before deciding if something similar makes sense for you.',
    },
  ],
};
