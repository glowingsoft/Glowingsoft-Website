import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const linkGroups = [
  {
    heading: 'Company',
    links: [
      { label: 'About Us', to: '/about-us' },
      { label: 'Portfolio', to: '/portfolio' },
      { label: 'Careers', to: '/careers' },
      { label: 'Remote Team', to: '/remote-team' },
      { label: 'Staff Augmentation', to: '/staff-augmentation' },
      { label: 'Contact Us', to: '/contact-us' },
    ],
  },
  {
    heading: 'Development Services',
    links: [
      { label: 'Financial Mobile Apps', to: '/fintech-mobile-app-development' },
      { label: 'Enterprise Software', to: '/enterprise-software-development' },
      { label: 'Mobile Platforms', to: '/mobile-platforms' },
      { label: 'Product & Interface Design', to: '/product-interface-design' },
      { label: 'Android Development', to: '/mobile-app-development/android' },
      { label: 'iOS Development', to: '/mobile-app-development/ios' },
    ],
  },
  {
    heading: 'Digital & AI Services',
    links: [
      { label: 'AI Business Automation', to: '/ai-business-automation' },
      { label: 'Predictive Analytics & ML', to: '/predictive-analytics-machine-learning' },
      { label: 'Business Intelligence', to: '/business-intelligence-dashboards' },
      { label: 'Quality Assurance & Reliability', to: '/quality-assurance-reliability' },
      { label: 'Digital Transformation Consulting', to: '/digital-transformation-consulting' },
      { label: 'SEO Marketing', to: '/seo-marketing' },
    ],
  },
  {
    // Older, more general versions of the services above. Kept internally linked here
    // (rather than in primary nav/footer) so they stay crawlable and don't lose the
    // ranking they've already built, without cluttering the main navigation.
    heading: 'More Services',
    links: [
      { label: 'Mobile App Development', to: '/mobile-app-development' },
      { label: 'Web Development', to: '/website-development' },
      { label: 'React Native Development', to: '/mobile-app-development/react-native' },
      { label: 'UI/UX Design', to: '/ui-ux-design' },
      { label: 'Artificial Intelligence', to: '/artificial-intelligence' },
      { label: 'Machine Learning', to: '/machine-learning' },
      { label: 'Data Science', to: '/data-science' },
      { label: 'Quality Assurance', to: '/quality-assurance' },
      { label: 'Consulting', to: '/consulting' },
      { label: 'Social Media Marketing', to: '/social-media-marketing' },
    ],
  },
];

export default function ServiceLinksDirectory() {
  return (
    <section className="bg-black px-4 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-8 font-righteous text-2xl text-white md:text-3xl">Explore All Services</h2>
          <nav aria-label="All service pages">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {linkGroups.map((group, gi) => (
                <motion.div
                  key={group.heading}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: gi * 0.15 }}
                  viewport={{ once: true }}
                >
                  <p className="mb-4 font-righteous text-base uppercase tracking-widest text-primary">{group.heading}</p>
                  <ul className="space-y-3">
                    {group.links.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          className="flex items-center gap-2 text-[15px] text-gray-300 transition-colors duration-200 hover:text-white"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 text-primary" viewBox="0 0 24 24">
                            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 12h16m-7-7l7 7l-7 7" />
                          </svg>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
