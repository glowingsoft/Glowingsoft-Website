import web from '../assets/icons/svg/web.svg';

import homeImage from '../assets/images/heroSection/main/home.webp';
import aiImage from '../assets/images/heroSection/main/services/artificial-intelligence.webp';
import consultingImage from '../assets/images/heroSection/main/services/consulting.webp';
import dataScienceImage from '../assets/images/heroSection/main/services/data-science.webp';
import machineLearningImage from '../assets/images/heroSection/main/services/machine-learning.webp';
import mobileDevImage from '../assets/images/heroSection/main/services/mobile-app-development.webp';
import qaImage from '../assets/images/heroSection/main/services/quality-assurance.webp';
import seoImage from '../assets/images/heroSection/main/services/seo-marketing.webp';
import socialMediaImage from '../assets/images/heroSection/main/services/social-media-marketing.webp';
import uiUxImage from '../assets/images/heroSection/main/services/ui-ux-design.webp';
import webDevImage from '../assets/images/heroSection/main/services/website-development.webp';

export type AnimatedCardItem = {
  id: number;
  title: string;
  description: string;
  className: string;
};

export type ServiceConfig = {
  hero: {
    initialHeading: string;
    highlightHeading: string;
    secondPartHeading?: string;
    imageUrl?: string;
    description: string;
    imageClassName?: string;
  };
  contact: {
    miniHeading: string;
    highlightMiniHeading: string;
    headingFirstPart: string;
    highlightHeading: string;
    headingSecondPart: string;
    description: string;
    points: string[];
  };
  animated: {
    initialHeading: string;
    highlightHeading: string;
    secondPartHeading: string;
    dynamicHeading: string;
    remainingText: string;
    description: string;
    data: AnimatedCardItem[];
  };
  boxes: {
    customHeading: string;
    data: any[];
  };
  transform: {
    initialHeading?: string;
    highlightHeading: string;
    remainingText: string;
    desc: string;
    points: string[];
  };
};

export const servicesData: Record<string, ServiceConfig> = {
  uiux: {
    hero: {
      initialHeading: 'Design That Speak,',
      highlightHeading: 'Experiences',
      secondPartHeading: 'That Connect',
      description:
        "At Glowingsoft, we craft visually stunning and user-friendly designs that enhance engagement and reflect your brand's identity. From wireframes to final visuals, our UI/UX and graphic design services ensure seamless user experiences.",
      // imageClassName: 'uiuxBg',
      imageUrl: uiUxImage,
    },
    contact: {
      miniHeading: 'Creative, Scalable, and',
      highlightMiniHeading: 'User-Driven',
      headingFirstPart: 'UI/UX &',
      highlightHeading: 'Graphic Design',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we craft intuitive digital experiences that go beyond aesthetics. Our goal is to create user interfaces that are not only visually engaging but also drive interaction, retention, and business growth.',
      points: [
        'Deep user research & journey mapping',
        'Fully responsive and scalable design systems',
        'UI/UX aligned with brand goals and accessibility standards',
      ],
    },
    animated: {
      initialHeading: 'We Craft Intuitive',
      highlightHeading: 'Interfaces',
      secondPartHeading: '& Visual Designs That',
      dynamicHeading: 'Reflect',
      remainingText: "Your Brand's Brilliance",
      description:
        "At Glowingsoft, we combine creativity with strategy to deliver powerful design solutions that engage users and elevate your brand. Whether you're building from scratch or refreshing your current platform, our designs ensure a seamless user journey with a stunning visual presence.",
      data: [
        {
          id: 1,
          title: 'User-Centered UI/UX Strategy',
          description:
            'We begin by understanding your users — their goals, behaviors, and expectations. Through user research, personas, and journey mapping, we gather insights that help us create user flows and experiences that feel natural and intuitive. At Glowingsoft, we make data-driven design decisions to build solutions that truly resonate with your audience.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Interactive Wireframing & Prototyping',
          description:
            'Our design process includes low-to-high fidelity wireframes and dynamic prototypes, allowing you to visualize your product early. This helps us iterate quickly and efficiently, ensuring your final design is both functional and user-friendly. At every step, we prioritize your brand goals while enhancing usability and engagement.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Usability Testing & Design Validation',
          description:
            'We validate every design through rigorous usability testing, collecting feedback and making improvements before launch. Our focus is on creating seamless digital experiences that are not only beautiful but also easy to use. With Glowingsoft, you can be confident that your design is optimized for real users and real-world scenarios.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for UI/UX & Graphic Design?',
      data: [
        {
          title: 'Expert Design Consultation',
          description:
            'We begin by understanding your vision and goals. Our design consultation sessions are focused on aligning our creative strategy with your business objectives to ensure impactful, user-focused solutions from day one.',
          icon: web,
        },
        {
          title: 'User-First Design Philosophy',
          description:
            'At Glowingsoft, we create with real users in mind. Our designs are intuitive, accessible, and purposeful—enhancing engagement and ensuring a smooth, enjoyable experience for your audience.',
          icon: web,
        },
        {
          title: 'Conversion-Oriented Approach',
          description:
            'Design without results is incomplete. That’s why we focus on performance and usability, optimizing every interface element to increase engagement, conversions, and customer satisfaction.',
          icon: web,
        },
        {
          title: 'Full-Cycle Design Services',
          description:
            'From discovery to delivery, our comprehensive design process covers UI/UX strategy, wireframes, visuals, and handoff-ready assets—providing everything you need to launch with confidence.',
          icon: web,
        },
        {
          title: 'Scalable & Smart Pricing',
          description:
            "Whether you're a startup or an established brand, our flexible pricing models are tailored to meet your needs without compromising on quality. Get high-value design that fits your budget.",
          icon: web,
        },
        {
          title: 'Fast, Reliable Delivery',
          description:
            'In today’s fast-moving world, speed matters. Our team ensures timely delivery without sacrificing creativity or quality—so you can move faster while staying ahead of the competition.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Vision into Stunning Design?',
      desc: "At Glowingsoft, we help brands navigate the digital landscape with smart design thinking, user-focused strategy, and pixel-perfect execution. Whether you're building a new product or refining an existing one, we're here to guide your journey — from concept to launch.",
      points: [
        'Tailored Design Consultation',
        'Strategic UX Planning',
        'Complete UI/UX Execution Roadmap',
      ],
    },
  },
  webDevelopment: {
    hero: {
      initialHeading: 'Scalable Web Development That',
      highlightHeading: 'Delivers',
      secondPartHeading: 'Results',
      description:
        'At Glowingsoft, we create user-focused web solutions with strong performance, security, and functionality—designed to support your growth and digital impact.',
      // imageClassName: 'webDevelopmentBg',
      imageUrl: webDevImage,
    },
    contact: {
      miniHeading: 'Robust, Scalable, and',
      highlightMiniHeading: 'Purpose-Driven',
      headingFirstPart: 'Web',
      highlightHeading: 'Development',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we build high-performance web solutions that go beyond just code. Our focus is on delivering fast, secure, and scalable websites and applications that offer exceptional user experiences while meeting your business objectives.',
      points: [
        'Custom web applications tailored to your goals',
        'Scalable, secure, and SEO-friendly code architecture',
        'Responsive design with performance optimization',
      ],
    },
    animated: {
      initialHeading: 'We Build Seamless Websites &',
      highlightHeading: 'Scalable',
      secondPartHeading: 'Web Apps That',
      dynamicHeading: 'Empower',
      remainingText: 'Your Brand Online',
      description:
        'At Glowingsoft, we blend strategic thinking with cutting-edge development to deliver fast, secure, and user-friendly websites and web applications. Whether you’re launching a new digital experience or upgrading an existing one, our goal is to create web solutions that engage users and drive results for your business.',
      data: [
        {
          id: 1,
          title: 'Custom Web Development',
          description:
            'We specialize in developing fully responsive, scalable, and performance-driven websites tailored to your brand’s goals. From corporate websites to dynamic web portals, we ensure every build is optimized for speed, SEO, and cross-device compatibility. At Glowingsoft, our developers work hand-in-hand with designers to deliver experiences that are as functional as they are beautiful.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Frontend & Backend Architecture',
          description:
            'Our web development process includes both frontend and backend architecture using modern frameworks and technologies like React, Next.js, Node.js, and Laravel. Whether it’s crafting engaging UI interactions or building powerful APIs and databases, we build secure and maintainable solutions that grow with your business.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Quality Testing & Performance Optimization',
          description:
            "Before launching, every project undergoes thorough quality assurance testing across browsers and devices. We fine-tune performance, load speed, and security to ensure your site or app performs at its best under real-world conditions. With Glowingsoft, you're not just getting a product — you're getting peace of mind.",
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'For Web Development?',
      data: [
        {
          title: 'Expert Web Consultation',
          description:
            'We begin by understanding your business goals and technical requirements. Our web consultation sessions focus on crafting digital solutions that align with your brand, ensuring strategic, secure, and scalable web outcomes from day one.',
          icon: web,
        },
        {
          title: 'User-First Development Philosophy',
          description:
            'At Glowingsoft, we build websites and apps with users in mind. Our solutions are fast, responsive, and accessible — focused on delivering seamless user journeys that enhance engagement and improve retention.',
          icon: web,
        },
        {
          title: 'Conversion-Oriented Development',
          description:
            'A website that doesn’t convert is just code. That’s why we emphasize performance, UX, and clear CTAs, optimizing every element to drive leads, sales, and user action — helping you grow your online presence effectively.',
          icon: web,
        },
        {
          title: 'Full-Cycle Development Services',
          description:
            "From planning to deployment, our full-stack development services cover frontend, backend, APIs, and CMS integration. Whether you're launching a new project or upgrading an existing one, we provide everything you need to go live successfully.",
          icon: web,
        },
        {
          title: 'Scalable & Smart Pricing',
          description:
            "Whether you're a startup or a growing enterprise, our flexible pricing is designed to fit your budget without compromising on quality. We deliver robust and efficient solutions with maximum value at every level.",
          icon: web,
        },
        {
          title: 'Fast, Reliable Delivery',
          description:
            'In web development, speed and reliability matter. Our expert team ensures timely launches without sacrificing functionality or design — helping your business stay ahead in the digital race.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Vision Into a Powerful Web Experience?',
      desc: 'At Glowingsoft, we help brands thrive in the digital world...',
      points: [
        'Custom Web Development Consultation',
        'Scalable Frontend & Backend Architecture',
        'End-to-End Web Execution Roadmap',
      ],
    },
  },
  mernStack: {
    hero: {
      initialHeading: 'Code That Innovates,',
      highlightHeading: 'Experiences',
      secondPartHeading: 'That Perform',
      description:
        'At Glowingsoft, we craft cutting-edge, high-performing web applications powered by the MERN Stack — MongoDB, Express.js, React, and Node.js. From scalable architecture to pixel-perfect UI, our MERN solutions turn your bold ideas into fast, secure, and future-ready digital products. We blend creativity, performance, and modern technology to deliver applications that grow with your business.',
      // imageClassName: 'webDevelopmentBg',
      imageUrl: homeImage,
    },
    contact: {
      miniHeading: 'Creative, Scalable, and',
      highlightMiniHeading: 'User-Driven',
      headingFirstPart: 'MERN Stack',
      highlightHeading: 'Development',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we specialize in building full-stack web applications using the MERN (MongoDB, Express.js, React, Node.js) stack — a powerful technology combination that enables seamless data flow, fast performance, and flexible scalability.',
      points: [
        'Full-Stack MERN Application Development',
        'Custom RESTful API and Microservices Integration',
        'React UI/UX Design and Front-End Optimization',
        'Node.js Backend Development and Cloud Deployment',
        'MongoDB Database Architecture and Management',
        'Progressive Web Apps (PWAs) and Single Page Applications (SPAs)',

      ],
    },
    animated: {
      initialHeading: 'We Build',
      highlightHeading: 'Scalable',
      secondPartHeading: 'Web Apps That',
      dynamicHeading: '  Reflect',
      remainingText: 'Your Brand’s Brilliance',
      description:
        'At Glowingsoft, we merge innovation with the power of the MERN stack to craft web applications that are lightning-fast, maintainable, and growth-oriented. Whether you’re launching a startup, upgrading an existing system, or creating an enterprise-grade platform — our team ensures seamless performance and a user experience that stands out across all devices.',
      data: [
        {
          id: 1,
          title: 'User-Centric Approach',
          description:
            'We begin by understanding your users — their needs, goals, and behavior patterns. With the MERN stack (MongoDB, Express, React, Node.js), we craft scalable, responsive, and high-performing web applications built entirely around your audience’s experience.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Interactive Planning & Prototyping',
          description:
            'We start every MERN project with a deep discovery and wireframing process, ensuring every feature aligns with business goals. Using React and Node.js, we rapidly prototype frontends and backend APIs for faster validation and refinement.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Performance Testing & Quality Assurance',
          description:
            "Our QA experts conduct performance, load, and security testing across all layers — from React components to MongoDB queries. We ensure your app performs flawlessly under real-world conditions.",
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'For MERN Stack Development?',
      data: [
        {
          title: 'Expert Full-Stack Consultation',
          description:
            'Our developers bring years of experience in designing full-stack architectures using MERN. We understand your business logic and transform it into efficient, scalable web solutions.',
          icon: web,
        },
        {
          title: 'User-First Development Philosophy',
          description:
            'Every feature we code is built around end-user behavior. We focus on usability, responsiveness, and accessibility — ensuring your app delivers intuitive experiences across all platforms.',
          icon: web,
        },
        {
          title: 'Conversion-Oriented Applications',
          description:
            'We don’t just deliver apps; we deliver results. By integrating analytics, SEO-ready structures, and optimized performance, we help you maximize conversions and engagement.',
          icon: web,
        },
        {
          title: 'End-to-End Development Process',
          description:
            "From architecture to deployment, we handle every aspect of MERN stack development — delivering secure, high-quality applications with faster time-to-market.",
          icon: web,
        },
        {
          title: 'Scalable & Smart Pricing',
          description:
            "Our flexible pricing models are designed for startups and enterprises alike. Get premium development services with full transparency and lifetime code ownership.",
          icon: web,
        },
        {
          title: 'Fast, Reliable Delivery',
          description:
            'Our agile workflow ensures faster iterations, on-time delivery, and robust support post-launch — so your web app stays reliable and high-performing at scale.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Vision Into a Modern, Scalable MERN App?',
      desc: 'At Glowingsoft, we empower businesses to lead the digital race through MERN-based architecture, API-driven design, and real-time performance. Whether you’re building a dynamic web portal or a SaaS product, we guide you from concept to deployment with seamless execution and measurable outcomes.',
      points: [
        'Tailored Full-Stack Solutions',
        'Scalable Cloud-Ready Architecture',
        'End-to-End MERN Stack Development',
      ],
    },
  },
  meanStack: {
    hero: {
      initialHeading: 'Code That Empowers,',
      highlightHeading: 'Experiences',
      secondPartHeading: 'That Deliver',
      description:
        'At Glowingsoft, we build powerful, performance-driven web applications using the MEAN Stack — MongoDB, Express.js, Angular, and Node.js. From concept to deployment, our MEAN experts develop scalable, maintainable, and future-ready solutions that deliver seamless user experiences and high efficiency across platforms. We combine creativity with technology to help businesses accelerate growth through modern digital transformation.',
      // imageClassName: 'webDevelopmentBg',
      imageUrl: homeImage,
    },
    contact: {
      miniHeading: 'Robust, Scalable, and',
      highlightMiniHeading: 'User-Driven',
      headingFirstPart: 'MEAN Stack',
      highlightHeading: 'Development',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we deliver robust, end-to-end web applications powered by the MEAN Stack — one of the most efficient full-stack JavaScript frameworks for modern web development. Using Angular for dynamic frontends and Node.js + Express.js for lightning-fast backends, we create applications that are responsive, secure, and built to scale.',
      points: [
        'Full-Stack MEAN Application Development',
        'Custom API & RESTful Service Integration',
        'Angular Frontend Development and UI Optimization',
        'Node.js and Express.js Backend Architecture',
        'MongoDB Database Design, Management, and Scaling',
        'Real-Time Web Applications and Dashboards',
        'Progressive Web Apps (PWAs) & Single Page Applications (SPAs)',
      ],
    },
    animated: {
      initialHeading: 'We Build',
      highlightHeading: 'Dynamic',
      secondPartHeading: 'Web Applications That',
      dynamicHeading: 'Reflect',
      remainingText: 'Your Brand’s Brilliance',
      description:
        'At Glowingsoft, we harness the full potential of the MEAN stack to build applications that are secure, scalable, and performance-optimized. Whether you`re launching a new web app, modernizing an existing platform, or creating an enterprise-grade system — our MEAN solutions combine powerful backend logic with visually stunning interfaces to ensure your users stay engaged and delighted.',
      data: [
        {
          id: 1,
          title: 'User-Centric Approach',
          description:
            'We focus on your users first — their challenges, preferences, and expectations. Using the MEAN stack (MongoDB, Express, Angular, Node.js), we design interactive web experiences that merge smooth front-end performance with a powerful backend.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Interactive Planning & Prototyping',
          description:
            'Every project begins with a strategic discovery phase — defining user flows, creating interactive Angular prototypes, and mapping API endpoints. This ensures a smooth build and faster time to market.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Performance Testing & Quality Assurance',
          description:
            "From Angular rendering speed to MongoDB query optimization, we rigorously test every layer for speed, reliability, and security — ensuring flawless performance and top-tier stability.",
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'For MEAN Stack Development?',
      data: [
        {
          title: 'Expert Full-Stack Consultation',
          description:
            'Our MEAN developers are skilled at combining all four technologies into one cohesive ecosystem. We architect scalable, high-performing solutions built for growth and long-term maintainability.',
          icon: web,
        },
        {
          title: 'User-First Development Philosophy',
          description:
            'We put user experience at the center of every decision. From frontend design in Angular to backend logic in Node.js, our apps are responsive, intuitive, and built to deliver seamless interactions.',
          icon: web,
        },
        {
          title: 'Conversion-Oriented Web Development',
          description:
            'We develop with purpose — optimizing for conversions, engagement, and retention. Every feature is data-driven to ensure your app delivers measurable business results.',
          icon: web,
        },
        {
          title: 'End-to-End Development Process',
          description:
            "We manage your entire MEAN project lifecycle — from concept and coding to testing and deployment — providing complete transparency and consistency throughout.",
          icon: web,
        },
        {
          title: 'Scalable & Smart Pricing',
          description:
            "Our pricing models are flexible and transparent, designed to fit both startups and enterprises. You get maximum value, lifetime code ownership, and ongoing support.",
          icon: web,
        },
        {
          title: 'Fast, Reliable Delivery',
          description:
            'We follow an agile workflow to ensure rapid development, smooth collaboration, and on-time delivery without compromising quality. Your MEAN app will be ready to perform from day one.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Vision into a High-Performing MEAN-App?',
      desc: 'At Glowingsoft, we empower businesses to thrive in a competitive market through MEAN-based architecture, modular development, and real-time application capabilities. Whether you need a complex enterprise portal or a sleek single-page web app, we’ll turn your concept into a scalable, powerful digital solution.',
      points: [
        'Tailored Full-Stack MEAN Development',
        'Optimized Architecture & Cloud Deployment',
        'End-to-End App Development & Maintenance',
      ],
    },
  },
  laravel: {
    hero: {
      initialHeading: 'Code That Empowers,',
      highlightHeading: 'Experiences',
      secondPartHeading: 'That Scale',
      description:
        'At Glowingsoft, we build high-performance, secure, and scalable web applications using PHP Laravel, the most elegant and powerful framework in modern web development. From robust APIs to dynamic business platforms, our Laravel experts deliver solutions that combine clean architecture, superior speed, and intuitive user experiences — helping you stay ahead in the digital race.',
      // imageClassName: 'webDevelopmentBg',
      imageUrl: homeImage,
    },
    contact: {
      miniHeading: 'Creative, Scalable, and',
      highlightMiniHeading: 'User-Driven',
      headingFirstPart: 'PHP Laravel',
      highlightHeading: 'Development',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we specialize in creating custom Laravel applications that are fast, reliable, and future-ready. As one of the most advanced PHP frameworks, Laravel offers unmatched flexibility and performance — empowering businesses with powerful backends, secure data handling, and seamless third-party integrations.',
      points: [
        'Custom Laravel Web Application Development',
        'Laravel API Development & Integration',
        'E-commerce Platforms and Marketplace Solutions',
        'Laravel CMS and CRM Development',
        'Secure Authentication & Authorization Systems',
        'Migration to Laravel from Legacy Systems',
        'Laravel Performance Optimization & Scalability',

      ],
    },
    animated: {
      initialHeading: 'We Build Dynamic',
      highlightHeading: 'Laravel Web Apps',
      secondPartHeading: 'That',
      dynamicHeading: 'Reflect',
      remainingText: 'Your Brand’s Brilliance',
      description:
        'At Glowingsoft, we bring together creative design and Laravel’s robust framework to craft seamless digital experiences. From startup MVPs to enterprise systems, we develop applications that are secure, maintainable, and performance-optimized — giving your brand the digital excellence it deserves.',
      data: [
        {
          id: 1,
          title: 'User-Centric Approach',
          description:
            'Our Laravel development approach starts with deep user research and data analysis. We design tailored web solutions that meet both business and user needs, ensuring fluid navigation, quick load times, and secure architecture.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Interactive Planning & Prototyping',
          description:
            'Every Laravel project begins with strategic planning, wireframing, and architecture setup. We focus on clarity, scalability, and future expansion right from the first phase.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Performance Testing & Quality Assurance',
          description:
            "Our QA team performs extensive testing on speed, security, and code quality — ensuring flawless functionality, consistent performance, and zero downtime across all environments.",
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'For Laravel Development?',
      data: [
        {
          title: 'Expert Laravel Consultation',
          description:
            'Our experienced Laravel developers design architectures that are fast, modular, and secure — ensuring maximum flexibility and long-term scalability for your web application.',
          icon: web,
        },
        {
          title: 'User-First Development Philosophy',
          description:
            'We create Laravel solutions that prioritize end-user experience. From smooth navigation to responsive UI and optimized performance, our applications deliver engagement and satisfaction.',
          icon: web,
        },
        {
          title: 'Conversion-Oriented Development',
          description:
            'Every line of code we write is aligned with business objectives — driving higher conversion rates and improved ROI through data-driven design and backend efficiency.',
          icon: web,
        },
        {
          title: 'End-to-End Laravel Development',
          description:
            "From ideation to deployment, we manage every step of your Laravel project lifecycle — ensuring a seamless build process with clear milestones and ongoing support.",
          icon: web,
        },
        {
          title: 'Scalable & Smart Pricing',
          description:
            "We offer transparent, scalable pricing models suitable for startups, SMEs, and enterprises — delivering exceptional Laravel development without hidden costs.",
          icon: web,
        },
        {
          title: 'Fast, Reliable Delivery',
          description:
            'Our agile development approach ensures on-time delivery, regular progress updates, and faster time-to-market — so your product launches efficiently and grows effortlessly.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Vision into a High-Performing Laravel App?',
      desc: 'At Glowingsoft, we empower businesses with Laravel-powered solutions that are flexible, secure, and built for performance. Whether you’re developing a custom platform or scaling your existing system, our Laravel experts deliver unmatched reliability and innovation from start to finish.',
      points: [
        'Tailored Laravel Application Development',
        'Advanced API & Backend Architecture',
        'End-to-End Product Execution & Maintenance',
      ],
    },
  },
  CodeIgniter: {
    hero: {
      initialHeading: 'Code That Accelerates,',
      highlightHeading: 'Experiences',
      secondPartHeading: 'That Inspire',
      description:
        'At Glowingsoft, we develop high-performing, scalable web applications using the PHP CodeIgniter framework, renowned for its simplicity, speed, and efficiency. From lightweight websites to enterprise-grade applications, our CodeIgniter experts craft digital experiences that combine clean architecture, robust functionality, and outstanding performance — empowering businesses to move faster and scale smarter.',
      // imageClassName: 'webDevelopmentBg',
      imageUrl: homeImage,
    },
    contact: {
      miniHeading: 'Robust, Scalable, and',
      highlightMiniHeading: 'Purpose-Driven',
      headingFirstPart: 'PHP CodeIgniter',
      highlightHeading: 'Development',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we leverage the flexibility and power of CodeIgniter to build tailor-made web solutions for startups, enterprises, and growing businesses. CodeIgniter’s MVC framework allows for faster development, cleaner code, and enhanced security — making it ideal for businesses looking for a reliable and lightweight PHP solution.',
      points: [
        'Custom CodeIgniter Web Application Development',
        'API & Third-Party Integration Services',
        'CodeIgniter eCommerce & CMS Development',
        'Migration from Core PHP or Other Frameworks',
        'Secure Authentication and Role-Based Access Systems',
        'CodeIgniter Plugin & Module Development',
        'Performance Optimization and Server Configuration',




      ],
    },
    animated: {
      initialHeading: 'We Build Dynamic',
      highlightHeading: ' CodeIgniter Web Apps',
      secondPartHeading: 'That',
      dynamicHeading: 'Reflect',
      remainingText: 'Your Brand’s Brilliance',
      description:
        'At Glowingsoft, we combine modern design principles with CodeIgniter’s powerful architecture to build web applications that are light, fast, and secure. Our developers ensure every project is optimized for performance and simplicity, providing your users with a seamless experience across all devices.',
      data: [
        {
          id: 1,
          title: 'User-Centric Approach',
          description:
            'We start by mapping your users’ digital journey to build fast, lightweight, and responsive web applications with CodeIgniter. Through data-driven UX insights, we structure applications that feel intuitive and perform flawlessly.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Interactive Planning & Prototyping',
          description:
            'Every CodeIgniter project starts with deep research, clear wireframes, and modular planning. We focus on lightweight frameworks, reusable components, and scalability from day one.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Quality Testing & Performance Optimization',
          description:
            "Our QA team conducts end-to-end testing to ensure your application performs seamlessly — from backend logic to frontend speed and security validations.",
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'For CodeIgniter Development?',
      data: [
        {
          title: 'Expert CodeIgniter Consultation',
          description:
            'Our PHP developers bring years of experience building web applications using CodeIgniter’s MVC structure — ensuring your app is fast, secure, and built to scale.',
          icon: web,
        },
        {
          title: 'User-First Development Philosophy',
          description:
            'We focus on the user journey at every stage — delivering interactive, easy-to-use applications that keep users engaged and drive conversions.',
          icon: web,
        },
        {
          title: 'Conversion-Oriented Web Applications',
          description:
            'From page load speed to backend efficiency, we optimize every element to enhance conversions and overall business performance.',
          icon: web,
        },
        {
          title: 'End-to-End CodeIgniter Development',
          description:
            "From requirement analysis to deployment, we handle every stage of the development cycle with precision, transparency, and agile execution.",
          icon: web,
        },
        {
          title: 'Scalable & Smart Pricing',
          description:
            "Our flexible engagement models and transparent pricing ensure maximum value, making our CodeIgniter services ideal for startups and enterprises alike.",
          icon: web,
        },
        {
          title: 'Fast, Reliable Delivery',
          description:
            'With our agile workflow and experienced team, we ensure projects are completed on time — maintaining quality, security, and scalability throughout.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Vision into a High-Performing CodeIgniter App',
      desc: 'At Glowingsoft, we help businesses build reliable, secure, and fast web applications with PHP CodeIgniter — combining performance, simplicity, and flexibility in one powerful framework. From concept to deployment, we turn your ideas into impactful digital products that drive growth.',
      points: [
        'Tailored CodeIgniter Web Development',
        'Optimized Architecture & API Integrations',
        'End-to-End Execution & Maintenance',
      ],
    },
  },
  SocialEngine: {
    hero: {
      initialHeading: 'Build Engaging Communities That',
      highlightHeading: ' Connect',
      secondPartHeading: 'and Grow',
      description:
        'At Glowingsoft, we design and develop powerful, scalable, and fully customized SocialEngine platforms to help you launch your own online community or social network with ease. Whether you’re building a niche forum, a professional network, or a brand-based community, our SocialEngine developers craft experiences that are interactive, secure, and built for long-term engagement.',
      // imageClassName: 'webDevelopmentBg',
      imageUrl: homeImage,
    },
    contact: {
      miniHeading: 'Robust, Scalable, and',
      highlightMiniHeading: 'Purpose-Driven',
      headingFirstPart: 'SocialEngine',
      highlightHeading: 'Development',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we provide complete SocialEngine development solutions — from setup and customization to advanced plugin development and UI redesign. SocialEngine is a robust PHP-based social networking framework that allows for custom community-building with full control over design, privacy, and features.',
      points: [
        'Custom SocialEngine Platform Development',
        'Social Network Design and UI/UX Enhancement',
        'Plugin & Module Development (Custom Features)',
        'Theme Customization and Responsive Redesign',
        'Third-Party API Integration (Chat, Payment, etc.)',
        'SocialEngine Migration, Upgrades, and Maintenance',
        'Security Optimization and Performance Tuning',
      ],
    },
    animated: {
      initialHeading: 'We Build',
      highlightHeading: 'Social Platforms That',
      secondPartHeading: 'That',
      dynamicHeading: 'Inspire',
      remainingText: 'Connection and Collaboration',
      description:
        'At Glowingsoft, we transform ideas into interactive communities. Our SocialEngine developers combine clean PHP coding, modern UI design, and advanced functionality to deliver platforms where users can connect, share, and grow. From startups launching new networks to enterprises creating private communities — we help you build spaces that thrive on engagement and trust.',
      data: [
        {
          id: 1,
          title: 'User-Centric Approach',
          description:
            'Our Social Engine development process revolves around user communities. We analyze audience behavior to create engaging, secure, and highly interactive social platforms. By combining PHP’s flexibility with Social Engine’s powerful community framework, we ensure users enjoy smooth navigation, quick content interactions..',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Interactive Planning & Prototyping',
          description:
            'We begin with discovery and strategic planning to understand your vision and target audience. Each feature — from feeds to groups — is wireframed and tested before development.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Quality Testing & Performance Optimization',
          description:
            "We ensure every platform runs seamlessly with high performance, strong security, and smooth scalability. From stress testing to code validation, quality is built into every phase.",
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for SocialEngine Development?',
      data: [
        {
          title: 'Expert SocialEngine Developers',
          description:
            'With years of experience in PHP and SocialEngine, our team builds feature-rich, secure, and high-performing community platforms tailored to your goals..',
          icon: web,
        },
        {
          title: 'User-First Development Philosophy',
          description:
            'We prioritize the user experience at every step — ensuring easy navigation, fast load times, and interfaces that encourage engagement and retention.',
          icon: web,
        },
        {
          title: 'Custom Features & Plugins',
          description:
            'Need unique functionality? We develop custom plugins, integrations, and admin controls that extend SocialEngine’s capabilities without compromising performance..',
          icon: web,
        },
        {
          title: 'End-to-End Development Support',
          description:
            "From concept and installation to deployment and ongoing maintenance, we handle the full lifecycle of your SocialEngine project — so you can focus on community growth.",
          icon: web,
        },
        {
          title: 'Scalable & Smart Pricing',
          description:
            "Our flexible pricing plans are designed to fit projects of any size — offering clear deliverables, no hidden costs, and full source code ownership.",
          icon: web,
        },
        {
          title: 'Reliable Delivery & Support',
          description:
            'We use agile workflows to deliver projects efficiently, with timely communication and continuous post-launch support for updates and optimization.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Launch',
      remainingText: 'Your Own Custom Social Network or Online Community?',
      desc: 'At Glowingsoft, we turn ideas into interactive digital communities powered by PHP SocialEngine. Whether it’s a social networking website, membership-based platform, or a brand community, we help you launch a secure, scalable, and beautifully designed platform that grows with your audience.',
      points: [
        'Custom SocialEngine Web Development',
        'Plugin & Module Integration',
        'Scalable Community Platform Deployment',
      ],
    },
  },
  mobileAppDevelopment: {
    hero: {
      initialHeading: 'Scalable Mobile Apps That Drive',
      highlightHeading: 'Engagement',
      secondPartHeading: '& Growth.',
      description:
        'At Glowingsoft, we build fast, secure, and user-friendly mobile apps for iOS, Android, and cross-platform—designed to engage users and scale with your business.',
      // imageClassName: 'mobileDevelopmentBg',
      imageUrl: mobileDevImage,
    },
    contact: {
      miniHeading: 'Powerful, Scalable, and',
      highlightMiniHeading: 'User-Centric',
      headingFirstPart: 'Mobile App',
      highlightHeading: 'Development',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we create high-impact mobile applications designed for performance, engagement, and growth. Whether it’s iOS, Android, or cross-platform, our apps combine sleek design with robust functionality — delivering seamless user experiences aligned with your business goals.',
      points: [
        'Custom mobile apps tailored to your business vision',
        'Scalable, secure, and high-performance architecture',
        'Intuitive UI/UX design with native and hybrid solutions',
      ],
    },
    animated: {
      initialHeading: 'We Build Scalable Mobile Apps That Drive',
      highlightHeading: 'Engagement',
      secondPartHeading: '&',
      dynamicHeading: 'Business',
      remainingText: 'Growth',
      description:
        "At Glowingsoft, we combine user-centric design with robust mobile development to deliver apps that are fast, intuitive, and built for impact. Whether you're launching a startup app or expanding your digital ecosystem, our mission is to craft mobile experiences that delight users and support your long-term growth.",
      data: [
        {
          id: 1,
          title: 'Custom Mobile App Development',
          description:
            'We develop fully responsive, scalable, and performance-optimized mobile apps tailored to your business goals. From sleek consumer apps to powerful enterprise solutions, we ensure every app is designed for smooth functionality, platform compatibility, and a premium user experience. At Glowingsoft, our developers collaborate closely with designers to create apps that are as polished as they are powerful.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Cross-Platform & Native Development',
          description:
            'Our mobile development expertise spans both native (iOS & Android) and cross-platform technologies like Flutter and React Native. Whether you need high-performance native capabilities or want to maximize reach with a single codebase, we build reliable, future-ready apps backed by clean architecture and scalable code.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Testing, Optimization & App Store Deployment',
          description:
            'Before any app goes live, it undergoes rigorous QA testing on real devices to ensure flawless performance, speed, and usability. We also handle optimization, debugging, and deployment to the App Store and Google Play. With Glowingsoft, you get more than just an app — you get a launch-ready solution built for success.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Mobile App Development?',
      data: [
        {
          title: 'Expert Mobile Strategy & Consultation',
          description:
            'We start by understanding your vision, target audience, and technical needs. Our mobile app consultation focuses on delivering strategic, secure, and scalable mobile solutions that align with your business goals from day one.',
          icon: web,
        },
        {
          title: 'User-First Mobile Design Philosophy',
          description:
            'At Glowingsoft, we build apps with the end-user in mind. Our interfaces are intuitive, responsive, and accessible — designed to create seamless user journeys that boost engagement, retention, and satisfaction.',
          icon: web,
        },
        {
          title: 'Conversion-Focused App Experiences',
          description:
            'A great app doesn’t just look good — it drives action. We emphasize UX, performance, and in-app flows that encourage user interaction, optimize retention, and help turn installs into loyal users or paying customers.',
          icon: web,
        },
        {
          title: 'Full-Cycle Mobile Development Services',
          description:
            'From initial planning and UI/UX design to development, testing, and deployment — we handle the complete mobile app lifecycle. Whether it’s iOS, Android, or cross-platform, we deliver high-quality, launch-ready solutions.',
          icon: web,
        },
        {
          title: 'Scalable Solutions with Smart Pricing',
          description:
            'No matter your stage — startup or enterprise — our pricing models are flexible and scalable. We focus on delivering high-performance apps with maximum ROI, without overextending your budget.',
          icon: web,
        },
        {
          title: 'Speedy, Reliable Delivery',
          description:
            'In mobile development, timing and dependability are key. Our agile teams work efficiently to ensure fast delivery and stable performance — so your app hits the market on time and works flawlessly.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Vision Into a Powerful Mobile App?',
      desc: "At Glowingsoft, we help businesses and startups succeed in the mobile-first world through smart development practices, scalable app architecture, and user-driven design. Whether you're building a brand-new app or revamping an existing one, we’re your trusted partner from concept to launch.",
      points: [
        'Custom Mobile App Development Consultation',
        'Scalable Cross-Platform & Native Architecture',
        'End-to-End Mobile App Execution Roadmap',
      ],
    },
  },
  AndroidDevelopment: {
    hero: {
      initialHeading: 'Innovative Android Apps That',
      highlightHeading: ' Drive',
      secondPartHeading: 'Engagement',
      description:
        'At Glowingsoft, we build feature-rich, high-performance Android applications designed to connect users and elevate brands. Our expert Android developers create apps that combine sleek design, powerful functionality, and seamless user experience — helping businesses reach millions of users across the Android ecosystem. From startups to enterprises, we turn mobile ideas into reality with precision and creativity.',
      // imageClassName: 'mobileDevelopmentBg',
      imageUrl: homeImage,
    },
    contact: {
      miniHeading: 'Powerful, Scalable, and',
      highlightMiniHeading: 'User-Centric',
      headingFirstPart: 'Android App',
      highlightHeading: 'Development',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we specialize in crafting custom Android applications tailored to your business goals. Our Android app development team combines modern design, native performance, and scalable code to create apps that delight users and drive measurable results.',
      points: [
        'Custom Android App Development',
        'Native & Cross-Platform Mobile Solutions',
        'UI/UX Design and Prototyping',
        'API Integration and Backend Connectivity',
        'E-commerce & Business App Development',
        'FinTech Solutions for Android',
        'Real-Time Apps (Chat, Streaming, GPS Tracking)',
        'App Testing, Debugging, and Optimization',

      ],
    },
    animated: {
      initialHeading: 'We Build',
      highlightHeading: 'Android Apps',
      secondPartHeading: 'That',
      dynamicHeading: 'Reflect',
      remainingText: 'Your Brand’s Brilliance',
      description:
        "At Glowingsoft, we bring together creativity and technology to design Android applications that engage, perform, and convert. Whether it’s a consumer-facing app, enterprise tool, or marketplace platform, we ensure each app is built with scalability, security, and superior performance in mind.",
      data: [
        {
          id: 1,
          title: 'Expert Android Developers',
          description:
            'Our team of skilled Android engineers uses the latest tools — Kotlin, Java, and Jetpack — to develop modern, reliable apps optimized for performance and user satisfaction.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'User-First Development Philosophy',
          description:
            'We craft intuitive, engaging mobile experiences by focusing on clean UI, seamless navigation, and a strong emotional connection between user and product.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Testing, Optimization & App Store Deployment',
          description:
            'Before any app goes live, it undergoes rigorous QA testing on real devices to ensure flawless performance, speed, and usability. We also handle optimization, debugging, and deployment to the App Store and Google Play. With Glowingsoft, you get more than just an app — you get a launch-ready solution built for success.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Mobile App Development?',
      data: [
        {
          title: 'Expert Mobile Strategy & Consultation',
          description:
            'We start by understanding your vision, target audience, and technical needs. Our mobile app consultation focuses on delivering strategic, secure, and scalable mobile solutions that align with your business goals from day one.',
          icon: web,
        },
        {
          title: 'User-First Mobile Design Philosophy',
          description:
            'At Glowingsoft, we build apps with the end-user in mind. Our interfaces are intuitive, responsive, and accessible — designed to create seamless user journeys that boost engagement, retention, and satisfaction.',
          icon: web,
        },
        {
          title: 'Conversion-Focused App Experiences',
          description:
            'A great app doesn’t just look good — it drives action. We emphasize UX, performance, and in-app flows that encourage user interaction, optimize retention, and help turn installs into loyal users or paying customers.',
          icon: web,
        },
        {
          title: 'Full-Cycle Mobile Development Services',
          description:
            'From initial planning and UI/UX design to development, testing, and deployment — we handle the complete mobile app lifecycle. Whether it’s iOS, Android, or cross-platform, we deliver high-quality, launch-ready solutions.',
          icon: web,
        },
        {
          title: 'Scalable Solutions with Smart Pricing',
          description:
            'No matter your stage — startup or enterprise — our pricing models are flexible and scalable. We focus on delivering high-performance apps with maximum ROI, without overextending your budget.',
          icon: web,
        },
        {
          title: 'Speedy, Reliable Delivery',
          description:
            'In mobile development, timing and dependability are key. Our agile teams work efficiently to ensure fast delivery and stable performance — so your app hits the market on time and works flawlessly.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Vision Into a Powerful Mobile App?',
      desc: "At Glowingsoft, we help businesses and startups succeed in the mobile-first world through smart development practices, scalable app architecture, and user-driven design. Whether you're building a brand-new app or revamping an existing one, we’re your trusted partner from concept to launch.",
      points: [
        'Custom Mobile App Development Consultation',
        'Scalable Cross-Platform & Native Architecture',
        'End-to-End Mobile App Execution Roadmap',
      ],
    },
  },
  IosDevelopment: {
    hero: {
      initialHeading: 'Scalable Mobile Apps That Drive',
      highlightHeading: 'Engagement',
      secondPartHeading: '& Growth.',
      description:
        'At Glowingsoft, we build fast, secure, and user-friendly mobile apps for iOS, Android, and cross-platform—designed to engage users and scale with your business.',
      // imageClassName: 'mobileDevelopmentBg',
      imageUrl: homeImage,
    },
    contact: {
      miniHeading: 'Powerful, Scalable, and',
      highlightMiniHeading: 'User-Centric',
      headingFirstPart: 'Mobile App',
      highlightHeading: 'Development',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we create high-impact mobile applications designed for performance, engagement, and growth. Whether it’s iOS, Android, or cross-platform, our apps combine sleek design with robust functionality — delivering seamless user experiences aligned with your business goals.',
      points: [
        'Custom mobile apps tailored to your business vision',
        'Scalable, secure, and high-performance architecture',
        'Intuitive UI/UX design with native and hybrid solutions',
      ],
    },
    animated: {
      initialHeading: 'We Build Scalable Mobile Apps That Drive',
      highlightHeading: 'Engagement',
      secondPartHeading: '&',
      dynamicHeading: 'Business',
      remainingText: 'Growth',
      description:
        "At Glowingsoft, we combine user-centric design with robust mobile development to deliver apps that are fast, intuitive, and built for impact. Whether you're launching a startup app or expanding your digital ecosystem, our mission is to craft mobile experiences that delight users and support your long-term growth.",
      data: [
        {
          id: 1,
          title: 'Custom Mobile App Development',
          description:
            'We develop fully responsive, scalable, and performance-optimized mobile apps tailored to your business goals. From sleek consumer apps to powerful enterprise solutions, we ensure every app is designed for smooth functionality, platform compatibility, and a premium user experience. At Glowingsoft, our developers collaborate closely with designers to create apps that are as polished as they are powerful.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Cross-Platform & Native Development',
          description:
            'Our mobile development expertise spans both native (iOS & Android) and cross-platform technologies like Flutter and React Native. Whether you need high-performance native capabilities or want to maximize reach with a single codebase, we build reliable, future-ready apps backed by clean architecture and scalable code.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Testing, Optimization & App Store Deployment',
          description:
            'Before any app goes live, it undergoes rigorous QA testing on real devices to ensure flawless performance, speed, and usability. We also handle optimization, debugging, and deployment to the App Store and Google Play. With Glowingsoft, you get more than just an app — you get a launch-ready solution built for success.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Mobile App Development?',
      data: [
        {
          title: 'Expert Mobile Strategy & Consultation',
          description:
            'We start by understanding your vision, target audience, and technical needs. Our mobile app consultation focuses on delivering strategic, secure, and scalable mobile solutions that align with your business goals from day one.',
          icon: web,
        },
        {
          title: 'User-First Mobile Design Philosophy',
          description:
            'At Glowingsoft, we build apps with the end-user in mind. Our interfaces are intuitive, responsive, and accessible — designed to create seamless user journeys that boost engagement, retention, and satisfaction.',
          icon: web,
        },
        {
          title: 'Conversion-Focused App Experiences',
          description:
            'A great app doesn’t just look good — it drives action. We emphasize UX, performance, and in-app flows that encourage user interaction, optimize retention, and help turn installs into loyal users or paying customers.',
          icon: web,
        },
        {
          title: 'Full-Cycle Mobile Development Services',
          description:
            'From initial planning and UI/UX design to development, testing, and deployment — we handle the complete mobile app lifecycle. Whether it’s iOS, Android, or cross-platform, we deliver high-quality, launch-ready solutions.',
          icon: web,
        },
        {
          title: 'Scalable Solutions with Smart Pricing',
          description:
            'No matter your stage — startup or enterprise — our pricing models are flexible and scalable. We focus on delivering high-performance apps with maximum ROI, without overextending your budget.',
          icon: web,
        },
        {
          title: 'Speedy, Reliable Delivery',
          description:
            'In mobile development, timing and dependability are key. Our agile teams work efficiently to ensure fast delivery and stable performance — so your app hits the market on time and works flawlessly.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Vision Into a Powerful Mobile App?',
      desc: "At Glowingsoft, we help businesses and startups succeed in the mobile-first world through smart development practices, scalable app architecture, and user-driven design. Whether you're building a brand-new app or revamping an existing one, we’re your trusted partner from concept to launch.",
      points: [
        'Custom Mobile App Development Consultation',
        'Scalable Cross-Platform & Native Architecture',
        'End-to-End Mobile App Execution Roadmap',
      ],
    },
  },
  ReactNative: {
    hero: {
      initialHeading: 'Scalable Mobile Apps That Drive',
      highlightHeading: 'Engagement',
      secondPartHeading: '& Growth.',
      description:
        'At Glowingsoft, we build fast, secure, and user-friendly mobile apps for iOS, Android, and cross-platform—designed to engage users and scale with your business.',
      // imageClassName: 'mobileDevelopmentBg',
      imageUrl: homeImage,
    },
    contact: {
      miniHeading: 'Powerful, Scalable, and',
      highlightMiniHeading: 'User-Centric',
      headingFirstPart: 'Mobile App',
      highlightHeading: 'Development',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we create high-impact mobile applications designed for performance, engagement, and growth. Whether it’s iOS, Android, or cross-platform, our apps combine sleek design with robust functionality — delivering seamless user experiences aligned with your business goals.',
      points: [
        'Custom mobile apps tailored to your business vision',
        'Scalable, secure, and high-performance architecture',
        'Intuitive UI/UX design with native and hybrid solutions',
      ],
    },
    animated: {
      initialHeading: 'We Build Scalable Mobile Apps That Drive',
      highlightHeading: 'Engagement',
      secondPartHeading: '&',
      dynamicHeading: 'Business',
      remainingText: 'Growth',
      description:
        "At Glowingsoft, we combine user-centric design with robust mobile development to deliver apps that are fast, intuitive, and built for impact. Whether you're launching a startup app or expanding your digital ecosystem, our mission is to craft mobile experiences that delight users and support your long-term growth.",
      data: [
        {
          id: 1,
          title: 'Custom Mobile App Development',
          description:
            'We develop fully responsive, scalable, and performance-optimized mobile apps tailored to your business goals. From sleek consumer apps to powerful enterprise solutions, we ensure every app is designed for smooth functionality, platform compatibility, and a premium user experience. At Glowingsoft, our developers collaborate closely with designers to create apps that are as polished as they are powerful.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Cross-Platform & Native Development',
          description:
            'Our mobile development expertise spans both native (iOS & Android) and cross-platform technologies like Flutter and React Native. Whether you need high-performance native capabilities or want to maximize reach with a single codebase, we build reliable, future-ready apps backed by clean architecture and scalable code.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Testing, Optimization & App Store Deployment',
          description:
            'Before any app goes live, it undergoes rigorous QA testing on real devices to ensure flawless performance, speed, and usability. We also handle optimization, debugging, and deployment to the App Store and Google Play. With Glowingsoft, you get more than just an app — you get a launch-ready solution built for success.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Mobile App Development?',
      data: [
        {
          title: 'Expert Mobile Strategy & Consultation',
          description:
            'We start by understanding your vision, target audience, and technical needs. Our mobile app consultation focuses on delivering strategic, secure, and scalable mobile solutions that align with your business goals from day one.',
          icon: web,
        },
        {
          title: 'User-First Mobile Design Philosophy',
          description:
            'At Glowingsoft, we build apps with the end-user in mind. Our interfaces are intuitive, responsive, and accessible — designed to create seamless user journeys that boost engagement, retention, and satisfaction.',
          icon: web,
        },
        {
          title: 'Conversion-Focused App Experiences',
          description:
            'A great app doesn’t just look good — it drives action. We emphasize UX, performance, and in-app flows that encourage user interaction, optimize retention, and help turn installs into loyal users or paying customers.',
          icon: web,
        },
        {
          title: 'Full-Cycle Mobile Development Services',
          description:
            'From initial planning and UI/UX design to development, testing, and deployment — we handle the complete mobile app lifecycle. Whether it’s iOS, Android, or cross-platform, we deliver high-quality, launch-ready solutions.',
          icon: web,
        },
        {
          title: 'Scalable Solutions with Smart Pricing',
          description:
            'No matter your stage — startup or enterprise — our pricing models are flexible and scalable. We focus on delivering high-performance apps with maximum ROI, without overextending your budget.',
          icon: web,
        },
        {
          title: 'Speedy, Reliable Delivery',
          description:
            'In mobile development, timing and dependability are key. Our agile teams work efficiently to ensure fast delivery and stable performance — so your app hits the market on time and works flawlessly.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Vision Into a Powerful Mobile App?',
      desc: "At Glowingsoft, we help businesses and startups succeed in the mobile-first world through smart development practices, scalable app architecture, and user-driven design. Whether you're building a brand-new app or revamping an existing one, we’re your trusted partner from concept to launch.",
      points: [
        'Custom Mobile App Development Consultation',
        'Scalable Cross-Platform & Native Architecture',
        'End-to-End Mobile App Execution Roadmap',
      ],
    },
  },
  socialMedia: {
    hero: {
      initialHeading: 'Social Media Marketing That Fuels',
      highlightHeading: 'Engagement',
      secondPartHeading: '& Growth',
      description:
        'At Glowingsoft, we craft data-driven social media campaigns that boost visibility, engage audiences, and grow your presence across all major platforms.',
      // imageClassName: 'socialMediaBg',
      imageUrl: socialMediaImage,
    },
    contact: {
      miniHeading: 'Powerful, Scalable, and',
      highlightMiniHeading: 'User-Centric',
      headingFirstPart: 'Powerful,',
      highlightHeading: 'Scalable',
      headingSecondPart: ', and Goal-Driven Social Media Marketing Services',
      description:
        'At Glowingsoft, we craft data-driven social media strategies that boost brand visibility, foster engagement, and drive measurable growth. From content creation to campaign execution, we help you build a strong online presence across platforms like Instagram, Facebook, LinkedIn, and more — aligned perfectly with your business goals.',
      points: [
        'Custom social media strategies tailored to your brand identity',
        'Scalable campaigns focused on reach, engagement, and conversions',
        'Creative content design with platform-specific optimization',
      ],
    },
    animated: {
      initialHeading: 'We Build Strategic Social Media Campaigns That Drive',
      highlightHeading: 'Engagement',
      secondPartHeading: '&',
      dynamicHeading: 'Business',
      remainingText: 'Growth',
      description:
        "At Glowingsoft, we blend creative content with data-driven strategy to deliver social media marketing that’s built for performance and impact. Whether you're building brand awareness or driving conversions, our mission is to help you connect with your audience and scale your digital presence across platforms.",
      data: [
        {
          id: 1,
          title: 'Custom Social Media Marketing Strategy',
          description:
            'We craft tailored social media strategies aligned with your brand goals. From startups to established businesses, our team designs campaigns that resonate with your audience and deliver measurable results — combining storytelling, design, and analytics to elevate your online presence.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Platform-Specific & Cross-Channel Execution',
          description:
            "Our expertise covers all major platforms — including Instagram, Facebook, LinkedIn, Twitter, and TikTok. Whether you're looking for platform-specific content or an integrated cross-channel campaign, we ensure consistency, creativity, and impact across every touchpoint.",
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Content Creation, Optimization & Performance Tracking',
          description:
            'From post design and video editing to copywriting and hashtag research, we handle every aspect of content creation. We also optimize for peak engagement, monitor real-time analytics, and continually refine strategies to ensure your campaigns perform at their best. With Glowingsoft, you don’t just get posts — you get growth-focused, ROI-driven results.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Social Media Marketing?',
      data: [
        {
          title: 'Expert Social Strategy & Consultation',
          description:
            'We begin by understanding your brand, goals, and audience. Our social media consultations are built around crafting data-driven strategies that drive visibility, engagement, and long-term growth across your preferred platforms.',
          icon: web,
        },
        {
          title: 'Audience-First Content Philosophy',
          description:
            'At Glowingsoft, we create with your audience in mind. From visuals to voice, our content is designed to connect, inspire, and convert — ensuring your brand message is consistent, engaging, and platform-optimized.',
          icon: web,
        },
        {
          title: 'Conversion-Focused App Experiences',
          description:
            'We don’t just aim for likes — we focus on results. Our campaigns are built to generate leads, increase sales, and drive meaningful actions. Through strong CTAs, targeting, and content strategy, we help turn followers into customers.',
          icon: web,
        },
        {
          title: 'Full-Spectrum Social Media Services',
          description:
            'From content planning and creation to publishing, community management, paid ads, and reporting — we manage the complete lifecycle of your social media presence across platforms like Instagram, Facebook, LinkedIn, TikTok, and more.',
          icon: web,
        },
        {
          title: 'Scalable Solutions with Smart Pricing',
          description:
            "Whether you're a startup or a growing brand, our flexible pricing models ensure you get high-impact campaigns that match your budget. We deliver results-driven strategies without compromising on quality.",
          icon: web,
        },
        {
          title: 'Fast, Reliable Execution',
          description:
            'In social media, timing is everything. Our team works efficiently to stay on top of trends, deliver content on schedule, and respond to audience interactions in real time — ensuring your brand stays active, relevant, and impactful.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Brand Into a Social Media Success?',
      desc: "At Glowingsoft, we help businesses and startups thrive in the digital age through strategic social media marketing, creative storytelling, and data-driven campaigns. Whether you're building a presence from scratch or scaling existing channels, we’re your trusted partner from strategy to execution.",
      points: [
        'Custom Social Media Marketing Consultation',
        'Platform-Specific & Cross-Channel Strategy',
        'End-to-End Campaign Planning & Management',
      ],
    },
  },
  qualityAssurance: {
    hero: {
      initialHeading: 'Quality Assurance & Testing That Ensures',
      highlightHeading: 'Reliability',
      secondPartHeading: '& Performance',
      description:
        'At Glowingsoft, we provide thorough QA and testing to ensure your digital products are secure, bug-free, and perform flawlessly across all devices.',
      // imageClassName: 'qaBg',
      imageUrl: qaImage,
    },
    contact: {
      miniHeading: 'Powerful, Scalable, and',
      highlightMiniHeading: 'User-Centric',
      headingFirstPart: 'Reliable',
      highlightHeading: 'Quality',
      headingSecondPart: 'Assurance & Testing Services That Drive Excellence',
      description:
        'At Glowingsoft, we provide end-to-end QA and testing solutions designed to ensure your digital products are robust, high-performing, and user-friendly. From manual to automated testing, we help businesses deliver flawless user experiences across all platforms and devices — aligned with your performance and reliability goals.',
      points: [
        'Customized QA plans tailored to your product lifecycle',
        'Scalable testing frameworks for rapid deployments and releases',
        'Comprehensive coverage: functionality, usability, performance & security',
      ],
    },
    animated: {
      initialHeading: 'We Deliver Quality That Builds',
      highlightHeading: 'Trust',
      secondPartHeading: '& Drives',
      dynamicHeading: 'Performance',
      remainingText: '',
      description:
        'At Glowingsoft, our Quality Assurance & Testing services are designed to ensure your digital products are reliable, secure, and user-friendly. From reducing bugs to improving user satisfaction, we help businesses confidently launch products that meet the highest standards of quality and performance.',
      data: [
        {
          id: 1,
          title: 'Custom QA Strategy Aligned with Your Business Goals',
          description:
            "We develop tailored QA strategies based on your project’s complexity, industry, and target audience. Whether you're a startup or an enterprise, our expert team integrates seamlessly into your development lifecycle to ensure every release meets functional, visual, and performance benchmarks.",
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Manual, Automated, and Cross-Platform Testing',
          description:
            'Our QA experts specialize in comprehensive testing — including functional, UI/UX, regression, integration, performance, and security testing. We cover all major platforms — web, mobile, and desktop — ensuring a consistent and flawless experience for your users, no matter where they engage.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Issue Detection, Reporting & Continuous Improvement',
          description:
            'From bug tracking to performance bottlenecks, we identify issues early, report with clarity, and support continuous improvement throughout your product journey. Our data-driven approach helps reduce time-to-market, lower risk, and improve overall product quality — ensuring your users enjoy a seamless experience, every time.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Quality Assurance & Testing?',
      data: [
        {
          title: 'Expert QA Strategy & Consultation',
          description:
            'We begin by understanding your product, business goals, and user expectations. Our QA consultations are focused on crafting tailored testing strategies that ensure reliability, performance, and scalability from day one.',
          icon: web,
        },
        {
          title: 'User-Centric Testing Philosophy',
          description:
            'At Glowingsoft, we test with your end-users in mind. From functional flows to edge cases, our testing approach ensures seamless and intuitive experiences — reducing friction and increasing satisfaction across all devices and platforms.',
          icon: web,
        },
        {
          title: 'Bug-Free, Conversion-Focused Experiences',
          description:
            'We don’t just test for bugs — we test for business outcomes. Our QA services help you build trust, retain users, and drive conversions by ensuring every feature performs exactly as intended, every time.',
          icon: web,
        },
        {
          title: 'Full-Spectrum QA Services',
          description:
            'From manual and automated testing to performance, security, cross-browser, and device compatibility — we handle the full lifecycle of testing for your web, mobile, and enterprise applications, ensuring full coverage and high quality.',
          icon: web,
        },
        {
          title: 'Scalable Testing with Flexible Engagements',
          description:
            'Whether you need dedicated QA support or a full QA team, our scalable solutions adapt to your project size and budget — offering reliable results without compromise on speed or depth.',
          icon: web,
        },
        {
          title: 'Fast, Transparent, and Reliable Execution',
          description:
            'We work closely with your development team to provide timely feedback, transparent bug reporting, and proactive risk mitigation — keeping your releases on schedule and your users happy.',
          icon: web,
        },
      ],
    },
    transform: {
      initialHeading: 'Looking To',
      highlightHeading: 'Deliver',
      remainingText: 'High-Quality, Bug-Free Digital Products?',
      desc: 'At Glowingsoft, we empower businesses and startups to launch with confidence through expert Quality Assurance & Testing services. From performance to usability, our testing strategies ensure your applications are reliable, secure, and deliver flawless user experiences across all platforms.',
      points: [
        'Custom QA Strategy & Consultation',
        'Manual, Automated & Cross-Platform Testing',
        'End-to-End Testing Lifecycle & Issue Resolution',
      ],
    },
  },
  consulting: {
    hero: {
      initialHeading: 'Consulting & Strategy That Drive',
      highlightHeading: 'Innovation',
      secondPartHeading: '& Growth',
      description:
        'At Glowingsoft, we offer expert consulting to guide your digital transformation—helping you make smart decisions, reduce risk, and accelerate growth through tailored strategies from ideation to launch.',
      // imageClassName: 'consultingBg',
      imageUrl: consultingImage,
    },
    contact: {
      miniHeading: 'Powerful, Scalable, and',
      highlightMiniHeading: 'User-Centric',
      headingFirstPart: 'Strategic',
      highlightHeading: 'Consulting',
      headingSecondPart: 'That Shapes Future-Ready Digital Solutions',
      description:
        "At Glowingsoft, we offer comprehensive consulting and strategy services to help you plan, build, and scale digital products with confidence. Whether you're launching a new idea or refining an existing solution, our expert guidance ensures your initiatives are aligned with business goals, market needs, and evolving technologies.",
      points: [
        'End-to-end consulting from discovery to execution and beyond',
        'Tailored strategies based on your business vision and market landscape',
        'Insight-driven planning to optimize ROI, reduce risk, and accelerate growth',
      ],
    },
    animated: {
      initialHeading: 'We Deliver Strategy That',
      highlightHeading: 'Inspires',
      secondPartHeading: 'Growth &',
      dynamicHeading: 'Accelerates',
      remainingText: 'Innovation',
      description:
        'At Glowingsoft, our Consulting & Strategy services empower businesses to make smarter digital decisions. We help you define a clear product vision, validate your ideas, and create scalable roadmaps — transforming concepts into high-impact solutions that drive measurable success.',
      data: [
        {
          id: 1,
          title: 'Tailored Strategic Planning Aligned with Your Vision',
          description:
            "Every business is unique — and so is our approach. We craft customized strategies that align with your goals, market dynamics, and user needs. Whether you're launching a product or refining your operations, our experts guide you from idea to execution with clarity and confidence.",
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Market Research, Product Discovery & Business Analysis',
          description:
            'From deep market research to product discovery workshops, we uncover actionable insights that shape your product’s direction. Our business analysts help you assess risks, identify opportunities, and prioritize features — ensuring your product meets both user expectations and business objectives.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Collaborative Roadmapping & Scalable Growth Planning',
          description:
            'We work closely with stakeholders to develop realistic roadmaps that support sustainable growth. From MVP scoping to long-term vision alignment, our strategic planning ensures every step of your digital journey is focused, agile, and results-driven — paving the way for innovation that lasts.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Consulting & Strategy?',
      data: [
        {
          title: 'Expert-Led Strategy & Digital Consultation',
          description:
            'We start by deeply understanding your business goals, market landscape, and user needs. Our strategic consultations are designed to align your vision with the right digital roadmap — empowering innovation from the ground up.',
          icon: web,
        },
        {
          title: 'Insight-Driven, User-Focused Planning',
          description:
            'At Glowingsoft, we shape strategies that put your audience first. From customer behavior analysis to UX optimization, our consulting approach ensures every decision enhances user experience and business outcomes.',
          icon: web,
        },
        {
          title: 'Goal-Oriented Product & Business Outcomes',
          description:
            'We focus on more than just plans — we deliver results. Our strategies are built to boost growth, streamline operations, and maximize ROI. Every move we recommend is tied to clear, measurable objectives.',
          icon: web,
        },
        {
          title: 'Full-Spectrum Strategy Services',
          description:
            'From product discovery, market research, and brand positioning to technology consultation and long-term scaling — we provide comprehensive strategic guidance tailored to startups, SMEs, and enterprises.',
          icon: web,
        },
        {
          title: 'Scalable Solutions, Tailored Engagements',
          description:
            "Whether you're validating an idea or scaling globally, our flexible consulting models adapt to your stage and resources — delivering strategic depth, speed, and clarity at every level.",
          icon: web,
        },
        {
          title: 'Agile, Collaborative, and Transparent Execution',
          description:
            'We work as an extension of your team — sharing ideas, tracking progress, and adjusting strategies in real-time. With transparent communication and agile methods, we keep your vision sharp and execution flawless.',
          icon: web,
        },
      ],
    },
    transform: {
      initialHeading: 'Ready to',
      highlightHeading: 'Elevate',
      remainingText: 'Your Business with Strategic Consulting?',
      desc: 'At Glowingsoft, we empower startups and enterprises to grow smarter through expert consulting and future-ready strategies. From identifying opportunities to shaping digital roadmaps, we partner with you to navigate challenges, innovate with confidence, and achieve measurable business impact.',
      points: [
        'Custom Business & Digital Strategy Consultation',
        'Industry-Specific Planning & Execution Frameworks',
        'End-to-End Product Discovery & Growth Strategy',
      ],
    },
  },
  dataScience: {
    hero: {
      initialHeading: 'Data Science That Powers Insightful',
      highlightHeading: 'Decisions',
      secondPartHeading: '& Intelligent Growth',
      description:
        'At Glowingsoft, we transform data into actionable insights with advanced data science—enabling smarter decisions, automation, and accelerated growth through tailored solutions from collection to visualization.',
      // imageClassName: 'dataScienceBg',
      imageUrl: dataScienceImage,
    },
    contact: {
      miniHeading: 'Powerful, Scalable, and',
      highlightMiniHeading: 'User-Centric',
      headingFirstPart: 'Strategic Data Science Consulting That Drives',
      highlightHeading: 'Intelligent',
      headingSecondPart: ', Future-Ready Solutions',
      description:
        'At Glowingsoft, we provide end-to-end data science consulting and strategy services to help you harness the power of data for smarter decision-making and innovation. Whether you’re building predictive models, optimizing operations, or uncovering actionable insights, our expert guidance ensures your data initiatives align with your business objectives, industry trends, and cutting-edge analytics technologies.',
      points: [
        'End-to-end data consulting from discovery to deployment and optimization',
        'Tailored strategies aligned with your business and data needs',
        'Insight-driven plans to boost ROI, reduce risk, and fuel growth',
      ],
    },
    animated: {
      initialHeading: 'We Deliver Data Science Strategies That Inspire',
      highlightHeading: 'Growth',
      secondPartHeading: '&',
      dynamicHeading: 'Accelerate',
      remainingText: 'Innovation',
      description:
        'At Glowingsoft, our Data Science Consulting & Strategy services empower businesses to make smarter, data-driven decisions. We help you define a clear analytics vision, validate your hypotheses, and create scalable roadmaps — transforming data into impactful insights that drive measurable success.',
      data: [
        {
          id: 1,
          title: 'Tailored Strategic Planning Aligned with Your Data Goals',
          description:
            'Every business is unique — and so is our approach. We craft customized data strategies that align with your objectives, industry trends, and data landscape. Whether you’re launching advanced analytics projects or optimizing existing models, our experts guide you from concept to execution with clarity and confidence.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Data Exploration, Analysis & Business Insights',
          description:
            'From comprehensive data assessment to exploratory analysis workshops, we uncover actionable insights that shape your data initiatives. Our analysts help you assess risks, identify opportunities, and prioritize use cases — ensuring your solutions meet both user needs and business goals.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Collaborative Roadmapping & Scalable Analytics Growth',
          description:
            'We work closely with stakeholders to develop practical roadmaps that support sustainable data-driven growth. From MVP model development to long-term AI/ML strategy alignment, our planning ensures every step of your data journey is focused, agile, and results-oriented — paving the way for innovation that lasts.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Data Science Consulting & Strategy?',
      data: [
        {
          title: 'Expert-Led Data Strategy & Analytics Consultation',
          description:
            'We begin by deeply understanding your business goals, data environment, and user needs. Our strategic consultations align your data vision with the right analytics roadmap empowering data-driven innovation from the ground up.',
          icon: web,
        },
        {
          title: 'Insight-Driven, User-Centric Data Planning',
          description:
            'At Glowingsoft, we craft data strategies that prioritize your audience. From customer behavior analysis to predictive modeling, our approach ensures every decision enhances user experience and business impact.',
          icon: web,
        },
        {
          title: 'Goal-Focused Data & Business Outcomes',
          description:
            'We deliver more than plans — we drive measurable results. Our strategies aim to boost growth, optimize operations, and maximize ROI through actionable data insights tied to clear objectives.',
          icon: web,
        },
        {
          title: 'Full-Spectrum Data Science Services',
          description:
            'From data discovery, exploratory analysis, and model development to technology consultation and scalable AI/ML deployment — we provide end-to-end guidance for startups, SMEs, and enterprises.',
          icon: web,
        },
        {
          title: 'Scalable Solutions, Tailored Engagements',
          description:
            'Whether you’re validating a data hypothesis or scaling AI globally, our flexible consulting adapts to your maturity and resources — delivering strategic depth, speed, and clarity at every stage.',
          icon: web,
        },
        {
          title: 'Agile, Collaborative, and Transparent Execution',
          description:
            'We integrate seamlessly with your team — sharing insights, tracking progress, and refining strategies in real-time. With transparent communication and agile workflows, we keep your data initiatives focused and effective.',
          icon: web,
        },
      ],
    },
    transform: {
      // initialHeading: 'Ready to',
      highlightHeading: 'Strategic',
      remainingText: 'Data Science Consulting & Solutions?',
      desc: 'At Glowingsoft, we empower your business with expert data science consulting and advanced analytics strategies. Whether you are a startup or an enterprise, we collaborate with you to harness the power of data to accelerate business growth, simplify data-driven decisions, and scale AI/ML solutions.',
      points: [
        'Custom Data Science & Analytics Strategy Consultation',
        'Industry-Specific Data Planning & Execution Frameworks',
        'End-to-End Data Discovery, Modeling & Growth Strategy',
      ],
    },
  },
  machineLearning: {
    hero: {
      initialHeading: 'Machine Learning That Drives Intelligent',
      highlightHeading: 'Decisions',
      secondPartHeading: '& Scalable Growth',
      description:
        'At Glowingsoft, we build smart, scalable machine learning solutions that drive automation, predictive insights, and innovation—helping businesses unlock the full potential of their data.',
      // imageClassName: 'mlBg',
      imageUrl: machineLearningImage,
    },
    contact: {
      miniHeading: 'Powerful, Scalable, and',
      highlightMiniHeading: 'User-Centric',
      headingFirstPart: 'Strategic Machine Learning Consulting That Drives',
      highlightHeading: 'Intelligent',
      headingSecondPart: ' Future-Ready Solutions',
      description:
        "At Glowingsoft, we offer end-to-end machine learning consulting and strategy services to help you leverage intelligent algorithms for smarter decision-making and business transformation. Whether you're training predictive models, automating processes, or deploying scalable AI solutions, our expert guidance ensures your ML initiatives align with business goals, industry trends, and the latest advancements in artificial intelligence.",
      points: [
        'End-to-end ML consulting from data preparation to model deployment and optimization',
        'Performance-focused plans to boost ROI, minimize risk, and drive innovation',
        'Custom strategies tailored to your business objectives and AI maturity',
      ],
    },
    animated: {
      initialHeading: 'We Deliver Machine Learning Strategies That Inspire',
      highlightHeading: 'Growth',
      secondPartHeading: '&',
      dynamicHeading: 'Accelerate',
      remainingText: 'Innovation',
      description:
        'At Glowingsoft, our Machine Learning Consulting & Strategy services empower businesses to unlock the full potential of AI. We help you define a clear machine learning vision, validate use cases, and design scalable model architectures — turning complex data into intelligent systems that drive measurable outcomes.',
      data: [
        {
          id: 1,
          title: 'Tailored Strategic Planning Aligned with Your ML Goals',
          description:
            "Every organization’s ML journey is unique — and so is our approach. We craft custom machine learning strategies aligned with your business goals, industry dynamics, and technical capabilities. Whether you're deploying your first model or scaling enterprise-wide ML, we guide you from concept to execution with clarity and confidence.",
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Data Preparation, Model Development & Actionable Insights',
          description:
            'From data preprocessing and feature engineering to model training and evaluation, we deliver hands-on expertise across the ML lifecycle. Our team helps you identify high-impact opportunities, mitigate model risks, and ensure your solutions are both accurate and business-relevant.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Collaborative Roadmapping & Scalable AI Deployment',
          description:
            'We collaborate with your stakeholders to build agile ML roadmaps that support long-term growth. From MVP prototyping to enterprise-scale AI deployment, our strategies ensure your ML initiatives are scalable, future-ready, and aligned with real-world impact.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Machine Learning Consulting & Strategy?',
      data: [
        {
          title: 'Machine Learning Strategy & AI Consultation',
          description:
            'We start by understanding your business goals, technical landscape, and data infrastructure. Our expert consultations help define your ML vision and align it with a strategic roadmap enabling intelligent automation.',
          icon: web,
        },
        {
          title: 'Insight-Driven, User-Centric ML Planning',
          description:
            'At Glowingsoft, we design machine learning strategies that prioritize both business value and user experience. From customer behavior modeling to personalized recommendations, we ensure every model delivers.',
          icon: web,
        },
        {
          title: 'Goal-Oriented ML Models with Measurable Impact',
          description:
            'We go beyond experimentation — we build ML models that generate results. Our strategies are focused on boosting efficiency, improving accuracy, and maximizing ROI through well-defined, outcome-driven machine learning.',
          icon: web,
        },
        {
          title: 'Full-Spectrum Machine Learning Services',
          description:
            'From data preparation, feature engineering, and algorithm selection to model training, evaluation, and deployment — we offer end-to-end ML support for startups, SMEs, and enterprises looking to innovate with AI.',
          icon: web,
        },
        {
          title: 'Scalable AI Solutions, Tailored for Your Growth Stage',
          description:
            "Whether you're validating an ML use case or scaling AI across your organization, our flexible consulting model adapts to your needs — offering strategic clarity, technical depth, and execution speed at every stage.",
          icon: web,
        },
        {
          title: 'Agile, Collaborative, and Transparent Execution',
          description:
            'We work as an extension of your team — continuously iterating, sharing progress, and fine-tuning models in real-time. With agile workflows and open communication, we ensure your machine learning journey stays focused.',
          icon: web,
        },
      ],
    },
    transform: {
      // initialHeading: 'Ready to',
      highlightHeading: 'Strategic',
      remainingText: 'Machine Learning Consulting & Solutions?',
      desc: "At Glowingsoft, we empower your business with expert machine learning consulting and intelligent automation strategies. Whether you're a startup or an enterprise, we partner with you to harness the power of ML algorithms to accelerate growth, enhance decision-making, and deploy scalable AI solutions.",
      points: [
        'Custom Machine Learning Strategy & Model Consultation',
        'Industry-Specific ML Planning & Implementation Frameworks',
        'End-to-End Model Development, Training & Optimization Strategy',
      ],
    },
  },
  ai: {
    hero: {
      initialHeading: 'AI That Powers Smart Decisions &',
      highlightHeading: 'Scalable',
      secondPartHeading: 'Growth',
      description:
        'At Glowingsoft, we deliver advanced AI solutions—like NLP, computer vision, and predictive analytics—to automate processes, enhance experiences, and drive scalable, intelligent growth.',
      // imageClassName: 'aiBg',
      imageUrl: aiImage,
    },
    contact: {
      miniHeading: 'Powerful, Scalable, and',
      highlightMiniHeading: 'User-Centric',
      headingFirstPart: 'Future-Ready',
      highlightHeading: 'Solutions',
      headingSecondPart: 'with Strategic AI Consulting',
      description:
        "At Glowingsoft, we offer end-to-end AI consulting and strategy services to help you harness the power of artificial intelligence for smarter decision-making and business transformation. Whether you're building intelligent systems, automating workflows, or deploying enterprise-grade AI solutions, our expert guidance ensures your AI initiatives align with business goals, industry demands, and the latest technological advancements.",
      points: [
        'Comprehensive AI consulting from data preparation to system design, deployment, and optimization',
        'Performance-driven strategies to maximize ROI, reduce risk, and accelerate innovation',
        'Custom AI roadmaps tailored to your business objectives, technical readiness, and growth vision',
      ],
    },
    animated: {
      initialHeading:
        'We Deliver Artificial Intelligence Strategies That Inspire',
      highlightHeading: 'Growth',
      secondPartHeading: '&',
      dynamicHeading: 'Accelerate',
      remainingText: 'Innovation',
      description:
        'At Glowingsoft, our Artificial Intelligence Consulting & Strategy services empower businesses to unlock the full potential of AI technologies. We help you define a clear AI vision, validate use cases, and design scalable intelligent systems — transforming complex data into smart solutions that drive measurable outcomes.',
      data: [
        {
          id: 1,
          title: 'Tailored Strategic Planning Aligned with Your AI Goals',
          description:
            'Every organization’s AI journey is unique — and so is our approach. We craft custom AI strategies aligned with your business objectives, industry dynamics, and technical capabilities. Whether you’re deploying your first AI system or scaling enterprise-wide intelligence, we guide you from concept to execution with clarity and confidence.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Data Preparation, AI Model Development & Actionable Insights',
          description:
            'From data preprocessing and feature engineering to AI model training and evaluation, we deliver hands-on expertise across the AI lifecycle. Our team helps you identify high-impact opportunities, mitigate risks, and ensure your solutions are both accurate and business-relevant.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Collaborative Roadmapping & Scalable AI Deployment',
          description:
            'We collaborate with your stakeholders to build agile AI roadmaps that support long-term growth. From MVP prototyping to enterprise-scale AI deployment, our strategies ensure your AI initiatives are scalable, future-ready, and aligned with real-world impact.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Artificial Intelligence Consulting & Strategy?',
      data: [
        {
          title: 'AI Strategy & Intelligent Automation Consultation',
          description:
            'We begin by understanding your business goals, technical environment, and data infrastructure. Our expert consultations help define your AI vision and create a strategic roadmap that enables intelligent automation.',
          icon: web,
        },
        {
          title: 'Insight-Driven, User-Centric AI Planning',
          description:
            'We design AI strategies that prioritize both business value and user experience. From natural language processing and computer vision to personalized recommendations.',
          icon: web,
        },
        {
          title: 'Goal-Oriented AI Solutions with Measurable Impact',
          description:
            'We build AI systems that drive real business value. Our strategies focus on improving operational efficiency, enhancing accuracy, and maximizing ROI through clearly defined, outcome-driven AI applications.',
          icon: web,
        },
        {
          title: 'Full-Spectrum Artificial Intelligence Services',
          description:
            'From data preparation, feature engineering, and algorithm selection to AI model training, evaluation, and deployment — we provide end-to-end AI support for startups, SMEs, and enterprises aiming to innovate with intelligent technologies.',
          icon: web,
        },
        {
          title: 'Scalable AI Solutions Tailored for Your Growth Stage',
          description:
            'Whether you’re validating an AI use case or scaling AI enterprise-wide, our flexible consulting model adapts to your needs — delivering strategic clarity, technical expertise, and rapid execution at every stage.',
          icon: web,
        },
        {
          title: 'Agile, Collaborative, and Transparent Execution',
          description:
            'We integrate seamlessly with your team — continuously iterating, sharing progress, and optimizing AI models in real-time. With agile workflows and open communication, we keep your AI initiatives focused and impactful.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Strategic',
      remainingText: 'Artificial Intelligence Consulting & Solutions?',
      desc: "At Glowingsoft, we empower your business with expert artificial intelligence consulting and intelligent automation strategies. Whether you're a startup or an enterprise, we partner with you to harness the power of AI technologies to accelerate growth, enhance decision-making, and deploy scalable intelligent solutions.",
      points: [
        'Custom Artificial Intelligence Strategy & Solution Consultation',
        'Industry-Specific AI Planning & Implementation Frameworks',
        'End-to-End AI Model Development, Training & Optimization Strategy',
      ],
    },
  },
  fintechMobileApp: {
    hero: {
      initialHeading: 'Mobile Banking & Payment Apps Built for',
      highlightHeading: 'Security',
      secondPartHeading: '& Scale',
      description:
        'At Glowingsoft, we build secure, fast, and compliant mobile apps for digital banking, payments, wallets, and lending — designed to handle real transactions and real regulatory scrutiny, for iOS, Android, and cross-platform.',
      imageUrl: mobileDevImage,
    },
    contact: {
      miniHeading: 'Secure, Compliant, and',
      highlightMiniHeading: 'Transaction-Ready',
      headingFirstPart: 'Financial',
      highlightHeading: 'Mobile App',
      headingSecondPart: 'Development Services',
      description:
        "At Glowingsoft, we build mobile applications for companies handling real money — digital banking apps, payment platforms, wallets, and lending products. Whether it's iOS, Android, or cross-platform, our apps combine secure architecture with the polish users expect from a financial product they trust with their money.",
      points: [
        'Mobile apps built for digital banking, payments, wallets, and lending',
        'Secure, auditable architecture built for real transaction volume',
        'Compliant, accessible UI that builds trust with financial users',
      ],
    },
    animated: {
      initialHeading: 'We Build Financial Mobile Apps That Handle Real',
      highlightHeading: 'Transactions',
      secondPartHeading: '& Real',
      dynamicHeading: 'Scrutiny',
      remainingText: '',
      description:
        "At Glowingsoft, we combine secure engineering with polished design to deliver mobile apps for companies where a bug isn't just an inconvenience — it's a transaction gone wrong. Whether you're launching a digital bank, a payment app, or a lending platform, our mission is to ship mobile experiences that are as trustworthy as they are usable.",
      data: [
        {
          id: 1,
          title: 'Digital Banking, Payment & Wallet App Development',
          description:
            'We develop fully responsive, scalable, and security-hardened mobile apps for digital banking, payment processing, and digital wallets. Every app is designed for compliance, transaction integrity, and a premium user experience — because financial apps get judged on trust before they get judged on design.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Cross-Platform & Native Development for Financial Products',
          description:
            'Our mobile development expertise spans native iOS & Android and cross-platform technologies like React Native — with the added rigor financial products require: encrypted local storage, biometric authentication, and secure API communication built in from the architecture stage.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Security Testing, QA & Compliant App Store Deployment',
          description:
            'Before any financial app goes live, it undergoes rigorous security and QA testing on real devices — covering transaction flows, edge cases, and failure states. We handle optimization, penetration-test-ready hardening, and deployment to the App Store and Google Play under their financial app review requirements.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Financial Mobile App Development?',
      data: [
        {
          title: 'Strategy Grounded in Financial Product Reality',
          description:
            'We start by understanding your regulatory environment, transaction flows, and target users. Our consultation focuses on a secure, compliant, and scalable mobile architecture from day one — not a generic app template.',
          icon: web,
        },
        {
          title: 'Trust-First Mobile Design',
          description:
            'At Glowingsoft, we build apps for users managing real money. Our interfaces are intuitive and accessible, but every flow — onboarding, KYC, payments — is designed to build the confidence financial users require.',
          icon: web,
        },
        {
          title: 'Built for Transaction Volume, Not Just Demos',
          description:
            'A financial app that works in a demo but buckles under real transaction load is a liability. We architect for the traffic and data integrity real financial products require.',
          icon: web,
        },
        {
          title: 'Full-Cycle Financial App Development',
          description:
            'From initial architecture and UI/UX design to development, security testing, and deployment — we handle the complete lifecycle for banking, payment, and lending apps.',
          icon: web,
        },
        {
          title: 'Scalable Engagements for Every Stage',
          description:
            "Whether you're a FinTech startup shipping your first product or an established institution modernizing a legacy app, our engagement models scale with you.",
          icon: web,
        },
        {
          title: 'Speedy, Reliable Delivery',
          description:
            'In FinTech, time-to-market matters — but not at the expense of security. Our agile teams balance speed with the rigor financial products demand.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Build',
      remainingText: 'A Financial Mobile App Users Trust?',
      desc: "At Glowingsoft, we help FinTech startups and financial institutions succeed in mobile-first banking through secure development practices, compliant architecture, and trust-focused design. Whether you're building a new digital bank or modernizing an existing app, we're your partner from concept to launch.",
      points: [
        'Financial Mobile App Consultation',
        'Secure, Compliant Architecture Planning',
        'End-to-End Financial App Execution Roadmap',
      ],
    },
  },
  enterpriseSoftware: {
    hero: {
      initialHeading: 'Enterprise Software That',
      highlightHeading: 'Replaces',
      secondPartHeading: 'Fragile Spreadsheets',
      description:
        'At Glowingsoft, we build business platforms, customer portals, and internal systems designed around how your business actually runs — reliable, secure, and built to replace the manual processes slowing your team down.',
      imageUrl: webDevImage,
    },
    contact: {
      miniHeading: 'Reliable, Secure, and',
      highlightMiniHeading: 'Purpose-Built',
      headingFirstPart: 'Enterprise',
      highlightHeading: 'Software',
      headingSecondPart: 'Development Services',
      description:
        'At Glowingsoft, we build web platforms that go beyond a marketing site. Our focus is on internal systems, customer portals, and business platforms that replace fragile spreadsheets and manual processes with reliable, purpose-built software your teams actually want to use.',
      points: [
        'Custom business platforms tailored to your operational workflows',
        'Role-based access, audit logs, and secure authentication built in',
        'Scalable architecture that grows with your headcount and data',
      ],
    },
    animated: {
      initialHeading: 'We Build Business Platforms &',
      highlightHeading: 'Internal Systems',
      secondPartHeading: 'That',
      dynamicHeading: 'Replace',
      remainingText: 'Manual Work',
      description:
        "At Glowingsoft, we build the software behind the scenes — customer portals, admin dashboards, and internal tools that replace spreadsheets, email chains, and manual approvals with reliable, auditable systems. Whether you're standardizing an operations process or launching a new customer-facing portal, our goal is software your teams trust enough to run the business on.",
      data: [
        {
          id: 1,
          title: 'Custom Business Platform Development',
          description:
            'We build fully responsive, scalable business platforms tailored to how your teams actually operate — from customer portals to internal admin tools. Every build is optimized for reliability, data integrity, and long-term maintainability, not just a fast initial launch.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Secure Backend Architecture & Access Control',
          description:
            'Our development process includes role-based access control, audit logging, and secure authentication using modern frameworks like React, Next.js, Node.js, and Laravel — so every action in your system is traceable and every user only sees what they should.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Quality Testing & Operational Reliability',
          description:
            'Before launching, every platform undergoes thorough testing across real usage scenarios — including the edge cases that matter when a system is handling real business operations. We fine-tune performance and security so your platform holds up under daily use.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Enterprise Software Development?',
      data: [
        {
          title: 'Consultation Grounded in Your Operations',
          description:
            'We begin by understanding your actual workflows — not a generic template. Our consultation sessions map your operational needs to a secure, scalable technical plan from day one.',
          icon: web,
        },
        {
          title: "Built for the People Who'll Actually Use It",
          description:
            'At Glowingsoft, we design internal tools and portals around the people who use them daily. Our solutions are fast, clear, and low-friction — because software your team avoids using is software that failed.',
          icon: web,
        },
        {
          title: 'Reliability-Focused Development',
          description:
            "A business platform that goes down or loses data isn't just inconvenient — it's a business risk. We emphasize data integrity, uptime, and clear error handling in every system we build.",
          icon: web,
        },
        {
          title: 'Full-Cycle Development Services',
          description:
            'From requirements gathering to deployment, our full-stack development covers frontend, backend, APIs, and integrations with the tools you already run your business on.',
          icon: web,
        },
        {
          title: 'Scalable & Smart Pricing',
          description:
            "Whether you're replacing one manual process or building a full internal platform, our flexible engagement models are designed to fit your budget without compromising on quality.",
          icon: web,
        },
        {
          title: 'Fast, Reliable Delivery',
          description:
            'Our expert team ensures timely, phased delivery so your team can start replacing manual processes incrementally, without waiting for a single big-bang launch.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Replace',
      remainingText: 'The Spreadsheets Running Your Business?',
      desc: "At Glowingsoft, we help enterprises and growing businesses replace fragile manual processes with reliable, purpose-built software. Whether it's a customer portal, an internal admin tool, or a full business platform, we're your partner from requirements to launch.",
      points: [
        'Enterprise Software Consultation',
        'Secure, Role-Based System Architecture',
        'End-to-End Platform Execution Roadmap',
      ],
    },
  },
  mobilePlatforms: {
    hero: {
      initialHeading: 'Mobile Platforms Built for',
      highlightHeading: 'Customers',
      secondPartHeading: ', Employees & Operations',
      description:
        'At Glowingsoft, we build cross-platform mobile apps for customers, employees, and internal operations — one codebase, native performance, built to scale across your organization.',
      imageUrl: homeImage,
    },
    contact: {
      miniHeading: 'Fast, Scalable, and',
      highlightMiniHeading: 'Cross-Platform',
      headingFirstPart: 'Mobile',
      highlightHeading: 'Platform',
      headingSecondPart: 'Development Services',
      description:
        'At Glowingsoft, we build cross-platform mobile apps using React Native for customer-facing products, employee tools, and enterprise operations. One codebase gets you to iOS and Android faster, without compromising on performance or the native feel your users expect.',
      points: [
        'Customer, employee, and enterprise apps from a single codebase',
        'Native performance with faster time-to-market than dual native builds',
        'Built for long-term maintainability across your app portfolio',
      ],
    },
    animated: {
      initialHeading: 'We Build Mobile Platforms That Scale Across Your',
      highlightHeading: 'Organization',
      secondPartHeading: ', Not Just',
      dynamicHeading: 'One',
      remainingText: 'App',
      description:
        "At Glowingsoft, we combine cross-platform efficiency with native-quality execution to deliver mobile apps for every part of your business — customer apps, field-team tools, internal operations dashboards. Whether you're launching your first mobile product or standardizing a portfolio of apps, our mission is to ship mobile experiences that perform like native and maintain like one codebase.",
      data: [
        {
          id: 1,
          title: 'Customer, Employee & Enterprise App Development',
          description:
            'We develop fully responsive, scalable mobile apps for every audience your business serves — from customer-facing products to internal tools your operations and field teams rely on daily. Every app is built for platform compatibility and a consistent, premium experience.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Cross-Platform Architecture, Native Performance',
          description:
            'Our React Native expertise means one codebase reaches iOS and Android without sacrificing native performance. Whether you need offline support, device integrations, or complex UI, we build reliable, future-ready apps backed by clean, scalable architecture.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Testing, Optimization & App Store Deployment',
          description:
            'Before any app goes live, it undergoes rigorous QA testing on real devices to ensure flawless performance, speed, and usability. We also handle optimization, debugging, and deployment to the App Store and Google Play — for a single app or a growing portfolio.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Mobile Platform Development?',
      data: [
        {
          title: 'Strategy Across Your Full App Portfolio',
          description:
            "We start by understanding not just one app, but how mobile fits across your customers, employees, and operations. Our consultation focuses on a scalable mobile strategy, not a one-off build.",
          icon: web,
        },
        {
          title: 'User-First Design for Every Audience',
          description:
            "At Glowingsoft, we design for the actual people using each app — customers expect polish, field teams need speed and reliability. Our interfaces are built around who's actually using them.",
          icon: web,
        },
        {
          title: 'Built for Adoption, Not Just Installs',
          description:
            'An internal app nobody opens is a wasted investment. We design for real adoption — fast, low-friction flows that your teams and customers actually want to use.',
          icon: web,
        },
        {
          title: 'Full-Cycle Mobile Platform Services',
          description:
            "From initial planning and UI/UX design to development, testing, and deployment — we handle the complete mobile app lifecycle across your organization's needs.",
          icon: web,
        },
        {
          title: 'Scalable Solutions with Smart Pricing',
          description:
            'Whether you need one app or a portfolio, our pricing models are flexible and scalable — built for maximum ROI as your mobile footprint grows.',
          icon: web,
        },
        {
          title: 'Speedy, Reliable Delivery',
          description:
            'Our agile teams work efficiently to ensure fast delivery and stable performance — so your apps hit the market on time and work flawlessly across devices.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Build',
      remainingText: 'Mobile Platforms Across Your Business?',
      desc: "At Glowingsoft, we help businesses build mobile platforms that serve customers, employees, and operations — through smart cross-platform development, scalable architecture, and user-driven design. Whether you're building a brand-new app or standardizing an app portfolio, we're your trusted partner from concept to launch.",
      points: [
        'Mobile Platform Strategy Consultation',
        'Cross-Platform Architecture Planning',
        'End-to-End Mobile Portfolio Execution Roadmap',
      ],
    },
  },
  productInterfaceDesign: {
    hero: {
      initialHeading: 'Product & Interface Design That',
      highlightHeading: 'Builds Trust',
      secondPartHeading: 'At Every Screen',
      description:
        'At Glowingsoft, we design interfaces for financial platforms, enterprise dashboards, and compliance-heavy products — where clarity, trust, and usability directly affect conversion and adoption.',
      imageUrl: uiUxImage,
    },
    contact: {
      miniHeading: 'Clear, Compliant, and',
      highlightMiniHeading: 'Conversion-Focused',
      headingFirstPart: 'Product &',
      highlightHeading: 'Interface Design',
      headingSecondPart: 'Services',
      description:
        'At Glowingsoft, we design interfaces your customers and compliance teams can trust. From banking apps to enterprise dashboards, our UI/UX work goes beyond aesthetics — it reduces support tickets, increases task completion, and builds the confidence financial and enterprise users expect.',
      points: [
        'Research-driven design for regulated and high-stakes products',
        'Design systems built for accessibility, clarity, and scale',
        'Interfaces optimized for trust, conversion, and task completion',
      ],
    },
    animated: {
      initialHeading: 'We Design Interfaces That',
      highlightHeading: 'Earn Trust',
      secondPartHeading: '& Drive',
      dynamicHeading: 'Adoption',
      remainingText: 'Across Every Touchpoint',
      description:
        "At Glowingsoft, we design for products where clarity isn't optional — banking apps, admin dashboards, and enterprise portals where a confusing interface means lost trust or a support ticket. Our process combines research, systems thinking, and usability rigor to ship interfaces that work the first time.",
      data: [
        {
          id: 1,
          title: 'Research for Regulated & High-Stakes Products',
          description:
            "We start with real user research — for financial products, that means understanding how people make decisions with money, verify identity, and build trust in an interface. For enterprise products, it means understanding the workflows your teams already have. Every design decision traces back to a real user need, not a trend.",
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Design Systems That Scale With Compliance',
          description:
            'We build component-based design systems that stay consistent across dozens of screens and states — including the error states, empty states, and edge cases that matter most in financial and enterprise products. This keeps your product usable as it grows, and keeps compliance and accessibility requirements built in from the start.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Usability Testing Before It Ships',
          description:
            'Every design is validated with real users before development starts — catching confusing flows, unclear copy, and friction points early. For products handling money or sensitive data, we pay special attention to trust signals, error recovery, and clarity under pressure.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Product & Interface Design?',
      data: [
        {
          title: 'Design Consultation Grounded in Your Business',
          description:
            'We start by understanding your product, your users, and — for financial and enterprise products — your compliance and security constraints. Every design decision is made with those constraints in mind, not discovered after the fact.',
          icon: web,
        },
        {
          title: 'Trust-First Design Philosophy',
          description:
            "When users are managing money or sensitive business data, trust is the product. We design interfaces that communicate security and competence at every step, not just visual polish.",
          icon: web,
        },
        {
          title: 'Conversion & Task-Completion Focused',
          description:
            'A beautiful interface that confuses users is a failed interface. We optimize for the outcome that matters — completed transactions, submitted forms, adopted workflows — and measure design decisions against it.',
          icon: web,
        },
        {
          title: 'Full-Cycle Design Services',
          description:
            'From research and wireframes to design systems and developer handoff, we cover the complete design lifecycle — so engineering never has to guess what a screen should do.',
          icon: web,
        },
        {
          title: 'Built for Regulated Industries',
          description:
            'Accessibility, compliance, and audit-friendly documentation are part of our process for financial and enterprise clients, not an afterthought bolted on before launch.',
          icon: web,
        },
        {
          title: 'Fast, Reliable Delivery',
          description:
            'Our design process is structured to keep pace with engineering sprints — so design is never the bottleneck between your idea and a shipped product.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Redesign',
      remainingText: 'An Interface Your Users Can Trust?',
      desc: "At Glowingsoft, we help financial and enterprise teams design interfaces that reduce friction, build trust, and hold up under real usage. Whether you're designing a new product or fixing a confusing existing one, we're here to guide the process from research to shipped screens.",
      points: [
        'Design Audit & Research Consultation',
        'Trust-Focused UX Strategy',
        'Complete Design System & Execution Roadmap',
      ],
    },
  },
  qualityAssuranceReliability: {
    hero: {
      initialHeading: "Quality Assurance Built for Systems Where",
      highlightHeading: 'Failure',
      secondPartHeading: "Isn't an Option",
      description:
        'At Glowingsoft, we provide rigorous QA and testing for financial and enterprise systems — catching issues before your customers do, when real transactions and real operational stakes are on the line.',
      imageUrl: qaImage,
    },
    contact: {
      miniHeading: 'Rigorous, Auditable, and',
      highlightMiniHeading: 'Transaction-Ready',
      headingFirstPart: 'Reliability-Focused',
      highlightHeading: 'Quality',
      headingSecondPart: 'Assurance & Testing Services',
      description:
        "At Glowingsoft, we provide end-to-end QA and testing solutions built for systems that can't afford to fail — banking apps, payment flows, enterprise platforms. From manual to automated testing, we help businesses ship with confidence across all platforms and devices, with the rigor regulated industries require.",
      points: [
        'QA plans tailored to compliance and transaction-critical products',
        'Automated regression testing for rapid, safe releases',
        'Full coverage: functionality, security, performance & edge cases',
      ],
    },
    animated: {
      initialHeading: 'We Deliver Quality That Holds Up Under Real',
      highlightHeading: 'Transactions',
      secondPartHeading: '& Real',
      dynamicHeading: 'Stakes',
      remainingText: '',
      description:
        'At Glowingsoft, our Quality Assurance & Reliability services are built for products where a missed bug has real consequences — a failed payment, a compliance gap, a broken workflow. We help financial and enterprise teams launch with the confidence that comes from rigorous, systematic testing, not hope.',
      data: [
        {
          id: 1,
          title: 'QA Strategy Built for Regulated & Critical Systems',
          description:
            "We develop tailored QA strategies based on your product's risk profile, compliance requirements, and transaction volume. Our team integrates into your development lifecycle to ensure every release meets functional, security, and performance benchmarks before it reaches real users.",
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Manual, Automated & Security-Focused Testing',
          description:
            'Our QA experts run comprehensive testing — functional, regression, integration, performance, and security testing — across web, mobile, and desktop. For financial and enterprise systems, we pay particular attention to transaction integrity, access control, and failure-state handling.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Issue Detection, Auditability & Continuous Improvement',
          description:
            'From bug tracking to performance bottlenecks, we identify issues early and report with the clarity your engineering and compliance teams need. Our approach reduces risk, shortens release cycles, and keeps your system reliable as it evolves.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Quality Assurance & Reliability?',
      data: [
        {
          title: 'QA Strategy Grounded in Risk',
          description:
            "We begin by understanding your product's risk profile — what happens if a transaction fails, if data leaks, if a workflow breaks. Our QA strategies are built around the failure modes that actually matter for your business.",
          icon: web,
        },
        {
          title: 'Testing for Real-World Financial & Operational Flows',
          description:
            'We test the flows that matter most — payments, approvals, transfers, compliance checks — not just happy-path demos. Our approach surfaces the edge cases that would otherwise reach production.',
          icon: web,
        },
        {
          title: 'Built for Confidence, Not Just Coverage',
          description:
            "A high test-coverage number means nothing if it doesn't reduce real risk. We focus QA effort on the scenarios most likely to cause financial, operational, or compliance harm.",
          icon: web,
        },
        {
          title: 'Full-Spectrum QA Services',
          description:
            'From manual and automated testing to security, performance, and cross-platform compatibility — we handle the full testing lifecycle for financial and enterprise applications.',
          icon: web,
        },
        {
          title: 'Scalable Testing with Flexible Engagements',
          description:
            'Whether you need dedicated QA support or a full embedded QA team, our scalable engagement model adapts to your release cadence and risk tolerance.',
          icon: web,
        },
        {
          title: 'Fast, Transparent, and Reliable Execution',
          description:
            'We work closely with your development team to provide timely feedback and transparent, audit-ready bug reporting — keeping releases on schedule without cutting corners.',
          icon: web,
        },
      ],
    },
    transform: {
      initialHeading: 'Looking To',
      highlightHeading: 'Ship',
      remainingText: 'With Confidence, Not Hope?',
      desc: 'At Glowingsoft, we help financial institutions and enterprises launch with confidence through rigorous Quality Assurance & Reliability engineering. From transaction integrity to compliance-critical flows, our testing strategies ensure your systems hold up under real-world conditions.',
      points: [
        'Risk-Based QA Strategy Consultation',
        'Manual, Automated & Security Testing',
        'End-to-End Testing Lifecycle & Compliance-Ready Reporting',
      ],
    },
  },
  digitalTransformationConsulting: {
    hero: {
      initialHeading: 'Digital Transformation Consulting for',
      highlightHeading: 'Legacy Systems',
      secondPartHeading: 'That Need to Modernize',
      description:
        'At Glowingsoft, we help financial institutions and enterprises plan technology roadmaps, de-risk complex migrations, and modernize legacy systems — without disrupting the operations that depend on them.',
      imageUrl: consultingImage,
    },
    contact: {
      miniHeading: 'Strategic, De-Risked, and',
      highlightMiniHeading: 'Execution-Ready',
      headingFirstPart: 'Digital Transformation',
      highlightHeading: 'Consulting',
      headingSecondPart: 'That Modernizes With Confidence',
      description:
        "At Glowingsoft, we offer consulting and technology strategy services to help you modernize legacy systems, plan complex migrations, and scale digital products with confidence. Whether you're replacing a core banking system or planning your next platform, our guidance is grounded in the operational realities of regulated and enterprise environments.",
      points: [
        'Legacy system audits and modernization roadmaps',
        'Migration planning that protects uptime and data integrity',
        'Technology strategy aligned with compliance and operational risk',
      ],
    },
    animated: {
      initialHeading: 'We Deliver Transformation Strategy That',
      highlightHeading: 'De-Risks',
      secondPartHeading: 'Modernization &',
      dynamicHeading: 'Accelerates',
      remainingText: 'Execution',
      description:
        'At Glowingsoft, our Digital Transformation Consulting helps financial and enterprise teams make confident technology decisions. We help you audit legacy systems, validate migration plans, and create realistic roadmaps — turning "we need to modernize" into an executable plan with clear milestones.',
      data: [
        {
          id: 1,
          title: 'Legacy System Audits & Modernization Planning',
          description:
            'Every legacy environment is different — and so is our approach. We audit your existing systems, identify the highest-risk dependencies, and build a modernization plan that sequences change without disrupting operations that depend on the systems you\'re replacing.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Migration Risk Assessment & Business Analysis',
          description:
            'From data migration risk to integration dependencies, we uncover the real risks a modernization project faces before they become expensive surprises mid-project. Our analysts help you sequence work to protect uptime and data integrity throughout the transition.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Collaborative Roadmapping for Regulated Environments',
          description:
            'We work closely with your stakeholders — including compliance and operations — to develop realistic roadmaps that respect audit requirements and change-management constraints. Every step is focused, sequenced, and de-risked.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Digital Transformation Consulting?',
      data: [
        {
          title: 'Consultation Grounded in Legacy Reality',
          description:
            'We start by deeply understanding your existing systems, their failure modes, and the operational risk of changing them. Our consultations produce a realistic modernization roadmap, not a theoretical one.',
          icon: web,
        },
        {
          title: 'Risk-First Migration Planning',
          description:
            'At Glowingsoft, we plan migrations around what could go wrong — data loss, downtime, compliance gaps — so the plan accounts for them before they happen, not after.',
          icon: web,
        },
        {
          title: 'Outcomes Tied to Business Continuity',
          description:
            "We focus on more than a modernized system — we deliver continuity throughout the transition. Every recommendation is tied to protecting the operations that depend on the system you're changing.",
          icon: web,
        },
        {
          title: 'Full-Spectrum Transformation Services',
          description:
            'From legacy audits and migration planning to technology selection and long-term scaling strategy — we provide comprehensive guidance for financial institutions and enterprises.',
          icon: web,
        },
        {
          title: 'Scalable Engagements, Tailored to Your Risk Tolerance',
          description:
            "Whether you need a focused audit or end-to-end migration oversight, our flexible consulting models adapt to your organization's pace and risk appetite.",
          icon: web,
        },
        {
          title: 'Agile, Collaborative, and Transparent Execution',
          description:
            'We work as an extension of your team — sharing findings, tracking migration progress, and adjusting plans in real-time. Transparent communication keeps stakeholders aligned throughout.',
          icon: web,
        },
      ],
    },
    transform: {
      initialHeading: 'Ready to',
      highlightHeading: 'Modernize',
      remainingText: 'Without Disrupting What Already Works?',
      desc: 'At Glowingsoft, we help financial institutions and enterprises modernize legacy systems and plan technology roadmaps with confidence. From identifying risk to shaping a sequenced migration plan, we partner with you to navigate transformation without disrupting the operations that depend on it.',
      points: [
        'Legacy System Audit & Modernization Consultation',
        'Migration Risk Assessment & Sequencing',
        'End-to-End Technology Roadmap & Execution Plan',
      ],
    },
  },
  businessIntelligence: {
    hero: {
      initialHeading: 'Business Intelligence That Turns Data Into',
      highlightHeading: 'Decisions',
      secondPartHeading: 'Your Leadership Can Act On',
      description:
        'At Glowingsoft, we build transaction dashboards, revenue reporting, and executive analytics that turn raw operational data into decisions — not just charts nobody reads.',
      imageUrl: dataScienceImage,
    },
    contact: {
      miniHeading: 'Real-Time, Actionable, and',
      highlightMiniHeading: 'Executive-Ready',
      headingFirstPart: 'Business Intelligence &',
      highlightHeading: 'Analytics',
      headingSecondPart: 'Consulting Services',
      description:
        "At Glowingsoft, we provide end-to-end business intelligence and analytics services to help you turn operational data into decisions. Whether you're building transaction dashboards, revenue reporting, or executive analytics views, our guidance ensures your data initiatives align with the decisions your leadership actually needs to make.",
      points: [
        'Dashboards built around decisions, not just data availability',
        'Transaction, revenue, and operational reporting that scales',
        'Analytics architecture aligned with your data infrastructure',
      ],
    },
    animated: {
      initialHeading: 'We Build Analytics That Inform',
      highlightHeading: 'Decisions',
      secondPartHeading: ', Not Just',
      dynamicHeading: 'Dashboards',
      remainingText: 'Nobody Opens',
      description:
        'At Glowingsoft, our Business Intelligence services help financial and enterprise teams turn operational data into decisions leadership actually acts on. We help you define what matters, build the pipelines to track it, and design dashboards people actually open — transforming raw data into measurable business impact.',
      data: [
        {
          id: 1,
          title: 'Dashboard Strategy Aligned with Real Decisions',
          description:
            'Every business tracks different things — and so does our approach. We work with your leadership to identify the metrics that actually drive decisions, then build dashboards around those metrics instead of every number that\'s technically available.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Transaction, Revenue & Operational Reporting',
          description:
            'From transaction-level reporting to executive revenue summaries, we build the analytics pipelines and visualizations that turn raw operational data into clear, trustworthy reporting your finance and operations teams can rely on.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Scalable Data Architecture & Governance',
          description:
            'We design data architecture that scales with your transaction volume and stays accurate as your business grows — with the data governance and access controls financial and enterprise reporting requires.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Business Intelligence & Analytics?',
      data: [
        {
          title: 'Consultation Focused on Decisions, Not Just Data',
          description:
            'We begin by understanding what decisions your leadership actually needs to make, then work backward to the data and dashboards that support them — not the other way around.',
          icon: web,
        },
        {
          title: "Built for the People Who'll Read the Reports",
          description:
            'At Glowingsoft, we design dashboards for executives and operators, not just analysts. Clear, actionable views that get opened and used, not exported and forgotten.',
          icon: web,
        },
        {
          title: 'Accuracy You Can Audit',
          description:
            "A dashboard that's wrong is worse than no dashboard. We build reporting pipelines with traceable data lineage, so every number can be explained and trusted.",
          icon: web,
        },
        {
          title: 'Full-Spectrum BI & Analytics Services',
          description:
            'From data pipeline design and dashboard development to executive reporting and predictive views — we provide end-to-end guidance for financial institutions and enterprises.',
          icon: web,
        },
        {
          title: 'Scalable Solutions, Tailored Engagements',
          description:
            'Whether you need one executive dashboard or a full analytics platform, our flexible engagement model adapts to your data maturity and reporting needs.',
          icon: web,
        },
        {
          title: 'Agile, Collaborative, and Transparent Execution',
          description:
            'We work closely with your team — sharing insights, iterating on dashboards, and refining metrics in real-time as your business questions evolve.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Turn Data Into',
      remainingText: 'Decisions Your Leadership Can Act On?',
      desc: "At Glowingsoft, we help financial institutions and enterprises turn operational data into real-time dashboards and executive reporting. Whether you're starting from spreadsheets or scaling an existing analytics platform, we help you build reporting that gets used, not ignored.",
      points: [
        'Business Intelligence Strategy Consultation',
        'Transaction & Revenue Reporting Architecture',
        'End-to-End Dashboard Design & Delivery',
      ],
    },
  },
  predictiveAnalyticsML: {
    hero: {
      initialHeading: 'Machine Learning That Forecasts',
      highlightHeading: 'Risk',
      secondPartHeading: ', Fraud & Customer Behavior',
      description:
        'At Glowingsoft, we build predictive models that forecast risk, detect fraud, and personalize customer experiences — turning your operational data into a genuine competitive advantage.',
      imageUrl: machineLearningImage,
    },
    contact: {
      miniHeading: 'Accurate, Explainable, and',
      highlightMiniHeading: 'Production-Ready',
      headingFirstPart: 'Predictive Analytics &',
      highlightHeading: 'Machine Learning',
      headingSecondPart: 'Consulting Services',
      description:
        "At Glowingsoft, we offer end-to-end machine learning consulting for financial and enterprise use cases — fraud detection, risk scoring, churn prediction, and personalization. Whether you're training your first model or scaling ML across the business, our guidance ensures models are accurate, explainable, and genuinely production-ready.",
      points: [
        'Fraud detection and risk-scoring model development',
        'Explainable models built for audit and compliance review',
        'Production deployment, monitoring, and ongoing tuning',
      ],
    },
    animated: {
      initialHeading: 'We Build ML Models That Forecast Risk &',
      highlightHeading: 'Detect',
      secondPartHeading: 'Fraud Before It',
      dynamicHeading: 'Costs',
      remainingText: 'You',
      description:
        'At Glowingsoft, our Predictive Analytics & Machine Learning services help financial and enterprise teams turn historical data into forward-looking intelligence. We help you define high-value use cases, build accurate models, and deploy them into production — turning complex data into decisions that reduce risk and improve outcomes.',
      data: [
        {
          id: 1,
          title: 'Fraud Detection & Risk-Scoring Model Development',
          description:
            "Every organization's risk profile is unique — and so is our approach. We build custom fraud detection and risk-scoring models aligned with your transaction patterns and regulatory requirements, deployed with the monitoring needed to catch model drift before it causes harm.",
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Data Preparation, Model Training & Validation',
          description:
            'From data preprocessing and feature engineering to model training and rigorous validation, we deliver hands-on expertise across the ML lifecycle — with particular attention to explainability, since financial models often need to be justified to auditors and regulators.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Production Deployment & Continuous Monitoring',
          description:
            "A model that works in a notebook isn't a product. We deploy models into production with the monitoring, retraining pipelines, and alerting needed to catch degrading accuracy before it affects real decisions.",
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for Predictive Analytics & Machine Learning?',
      data: [
        {
          title: 'ML Strategy Grounded in Business Value',
          description:
            "We start by identifying the highest-value use cases for your business — fraud detection, churn prediction, risk scoring — and build a roadmap that gets a model into production, not just a research paper.",
          icon: web,
        },
        {
          title: 'Explainable Models for Regulated Industries',
          description:
            "For financial and enterprise use cases, a model that can't be explained to an auditor is a model that can't ship. We prioritize explainability alongside accuracy.",
          icon: web,
        },
        {
          title: 'Models Measured by Business Impact',
          description:
            "We go beyond experimentation — we build models that generate results, measured against the business metric they're meant to improve, not just accuracy scores in isolation.",
          icon: web,
        },
        {
          title: 'Full-Spectrum ML Services',
          description:
            'From data preparation and feature engineering to model training, validation, deployment, and monitoring — we offer end-to-end ML support for financial institutions and enterprises.',
          icon: web,
        },
        {
          title: 'Scalable AI Solutions for Your Growth Stage',
          description:
            "Whether you're validating your first ML use case or scaling models across the organization, our flexible consulting model adapts to your data maturity and risk tolerance.",
          icon: web,
        },
        {
          title: 'Agile, Collaborative, and Transparent Execution',
          description:
            'We work as an extension of your team — continuously iterating, sharing model performance, and fine-tuning in real-time as your data and business needs evolve.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Forecast',
      remainingText: 'Risk Before It Becomes a Loss?',
      desc: 'At Glowingsoft, we help financial institutions and enterprises deploy machine learning that actually reduces risk — fraud detection, risk scoring, and predictive analytics grounded in your real data and regulatory environment. We partner with you from use-case selection to production monitoring.',
      points: [
        'ML Use-Case & Strategy Consultation',
        'Explainable Model Development & Validation',
        'Production Deployment & Ongoing Monitoring',
      ],
    },
  },
  aiBusinessAutomation: {
    hero: {
      initialHeading: 'AI Automation That Eliminates',
      highlightHeading: 'Manual Work',
      secondPartHeading: 'Across Your Operations',
      description:
        'At Glowingsoft, we build AI assistants, workflow automation, and document processing that eliminate manual work across financial and operational teams — integrated into the workflows you already run.',
      imageUrl: aiImage,
    },
    contact: {
      miniHeading: 'Practical, Integrated, and',
      highlightMiniHeading: 'Operations-Ready',
      headingFirstPart: 'AI Business',
      highlightHeading: 'Automation',
      headingSecondPart: 'Consulting Services',
      description:
        "At Glowingsoft, we offer end-to-end AI automation consulting to help you eliminate manual work across financial and operational teams. Whether you're automating document processing, building AI assistants, or deploying fraud alerts, our guidance ensures AI initiatives integrate into your existing workflows instead of disrupting them.",
      points: [
        'Workflow automation for document processing, approvals & alerts',
        'AI assistants and intelligent search integrated into daily tools',
        'Automation designed to fit existing operations, not replace them overnight',
      ],
    },
    animated: {
      initialHeading:
        'We Build AI Automation That Removes',
      highlightHeading: 'Manual Work',
      secondPartHeading: ', Not',
      dynamicHeading: 'Your',
      remainingText: "Team's Judgment",
      description:
        "At Glowingsoft, our AI Business Automation services help financial and operational teams eliminate the manual, repetitive work slowing them down — document processing, data entry, alerts, first-pass approvals. We help you define a clear automation roadmap and design AI systems that augment your team's judgment instead of replacing it.",
      data: [
        {
          id: 1,
          title: 'Document Processing & OCR Automation',
          description:
            'We build AI systems that read, extract, and process documents — invoices, statements, applications, KYC forms — turning hours of manual data entry into automated workflows that free your team for higher-value work.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'AI Assistants & Intelligent Workflow Automation',
          description:
            'From internal AI assistants to automated approval workflows and fraud detection alerts, we integrate AI directly into the tools your team already uses — so automation fits into your operations instead of requiring a new system to learn.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Rollout, Monitoring & Human-in-the-Loop Design',
          description:
            "We deploy automation with human review built into the workflow where it matters most — so your team stays in control of high-stakes decisions while AI handles the repetitive volume. Every system ships with monitoring to catch errors before they compound.",
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for AI Business Automation?',
      data: [
        {
          title: 'Automation Strategy Grounded in Your Operations',
          description:
            'We begin by mapping your actual workflows — where the manual bottlenecks are, and where automation delivers real time savings, not just novelty. Our roadmap targets the highest-impact automation first.',
          icon: web,
        },
        {
          title: 'Human-in-the-Loop by Design',
          description:
            "At Glowingsoft, we design automation that augments your team's judgment on high-stakes decisions, while removing the repetitive work that doesn't need a human touch.",
          icon: web,
        },
        {
          title: 'Automation Measured by Time & Risk Saved',
          description:
            'We build automation that delivers real business value — hours saved, errors reduced, faster turnaround — measured against clear before-and-after metrics, not just "we added AI."',
          icon: web,
        },
        {
          title: 'Full-Spectrum AI Automation Services',
          description:
            'From document processing and workflow automation to AI assistants and intelligent search — we provide end-to-end automation support for financial institutions and enterprises.',
          icon: web,
        },
        {
          title: 'Scalable Automation for Your Growth Stage',
          description:
            "Whether you're automating one workflow or rolling out automation across departments, our flexible engagement model adapts to your operational complexity.",
          icon: web,
        },
        {
          title: 'Agile, Collaborative, and Transparent Execution',
          description:
            'We integrate seamlessly with your team — continuously iterating, sharing automation performance, and refining in real-time as your operational needs evolve.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Automate',
      remainingText: 'The Manual Work Slowing Your Team Down?',
      desc: "At Glowingsoft, we help financial institutions and enterprises eliminate manual work through practical AI automation — document processing, workflow automation, and intelligent assistants that integrate into operations your team already runs. We partner with you from use-case discovery to production rollout.",
      points: [
        'AI Automation Use-Case Consultation',
        'Workflow Integration & Human-in-the-Loop Design',
        'End-to-End Automation Rollout & Monitoring',
      ],
    },
  },
  seo: {
    hero: {
      initialHeading: 'SEO Strategies That Boost',
      highlightHeading: 'Visibility',
      secondPartHeading: '& Organic Growth',
      description:
        'At Glowingsoft, we deliver data-driven Search Engine Optimization that improves rankings, drives qualified traffic, and converts visitors into customers — without relying on guesswork or outdated tactics.',
      imageUrl: seoImage,
      // imageClassName: 'seoBg',
    },
    contact: {
      miniHeading: 'Sustainable, Measurable &',
      highlightMiniHeading: 'Growth-Focused',
      headingFirstPart: 'ROI-Driven',
      highlightHeading: 'SEO',
      headingSecondPart: 'Services for Long-Term Visibility',
      description:
        'We help brands build durable organic presence through technical excellence, strategic content, and authority building. From audits to execution, our SEO services align search intent with business goals to amplify qualified traffic and conversions.',
      points: [
        'Comprehensive technical, content & authority roadmap',
        'Scalable architecture & Core Web Vitals optimization',
        'Intent‑aligned content clusters that convert',
      ],
    },
    animated: {
      initialHeading: 'We Engineer Organic Growth With',
      highlightHeading: 'Strategic',
      secondPartHeading: 'SEO That',
      dynamicHeading: 'Accelerates',
      remainingText: 'Visibility & Revenue',
      description:
        'Our SEO methodology blends deep technical analysis, search intent modeling, and performance content frameworks. Whether you are launching a new product, scaling a SaaS platform, or revitalizing stagnating traffic, we architect sustainable growth engines — not vanity keyword spikes.',
      data: [
        {
          id: 1,
          title: 'Technical & Structural SEO Foundation',
          description:
            'We perform full-stack audits: crawl health, index coverage, site architecture, Core Web Vitals, schema, internal linking, and multilingual handling. The result is a prioritized remediation roadmap engineered for scalability and search equity distribution.',
          className: 'empoweringCard1',
        },
        {
          id: 2,
          title: 'Search Intent & Content Growth Engine',
          description:
            'We build topic clusters and pillar pages mapped to buyer journeys. Using semantic keyword modeling & competitive gap analysis, we craft conversion-focused content briefs that strengthen topical authority and accelerate ranking velocity.',
          className: 'empoweringCard2',
        },
        {
          id: 3,
          title: 'Authority, Performance & Continuous Optimization',
          description:
            'From strategic internal linking and structured data to white-hat digital PR & performance monitoring — we iterate using analytics, SERP behavior, and engagement signals to protect gains and unlock new growth layers.',
          className: 'empoweringCard3',
        },
      ],
    },
    boxes: {
      customHeading: 'for SEO Services?',
      data: [
        {
          title: 'Full-Funnel SEO Strategy',
          description:
            'We architect holistic strategies spanning technical, on‑page, and off‑page SEO — ensuring every layer supports scalable organic acquisition and brand trust.',
          icon: web,
        },
        {
          title: 'Technical Excellence First',
          description:
            'We eliminate crawl waste, fix indexation barriers, improve Core Web Vitals, and structure your site for algorithm clarity — laying a durable foundation for growth.',
          icon: web,
        },
        {
          title: 'Intent-Led Content Frameworks',
          description:
            'We build content clusters & conversion assets driven by search intent and user psychology — not arbitrary keyword stuffing — to maximize qualified traffic & leads.',
          icon: web,
        },
        {
          title: 'Authority & Trust Building',
          description:
            'Through ethical digital PR, strategic internal linking, and entity optimization, we elevate topical authority while strengthening long-term ranking resilience.',
          icon: web,
        },
        {
          title: 'Scalable Reporting & Transparency',
          description:
            'You get clear KPI dashboards: visibility, CTR, conversion impact & content performance — enabling data-backed prioritization and continual refinement.',
          icon: web,
        },
        {
          title: 'Sustainable Compounding Growth',
          description:
            'We focus on systems that keep working: evergreen frameworks, internal link economies, schema automation, and programmatic content scalability.',
          icon: web,
        },
      ],
    },
    transform: {
      highlightHeading: 'Transform',
      remainingText: 'Your Website Into an Organic Growth Engine?',
      desc: 'Glowingsoft partners with you to operationalize SEO as a durable acquisition channel — integrating technical performance, strategic content, and authority development into a repeatable, ROI-driven framework.',
      points: [
        'Comprehensive Technical & Content Audit',
        'Strategic Keyword & Topic Cluster Roadmap',
        'Execution & Optimization Action Plan',
      ],
    },
  },
};
