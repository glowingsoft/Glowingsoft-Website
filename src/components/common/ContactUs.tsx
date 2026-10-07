import React from 'react';
import contactUsBg from '../../assets/images/common/contactUsBg.png';
import DynamicHeading from './DynamicHeading';
import OrbitalClientsAdvanced from './OrbitalClient';
import ContactForm from './ContactForm';

const customClients = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    company: 'TechVentures Inc.',
    image: 'https://randomuser.me/api/portraits/women/1.jpg',
    description: 'Pioneering AI-driven solutions',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Chief Technology Officer',
    company: 'CloudScale Systems',
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
    description: 'Architecting cloud infrastructure',
  },
  {
    id: 3,
    name: 'Emma Williams',
    role: 'Head of Product',
    company: 'InnovateLab',
    image: 'https://randomuser.me/api/portraits/women/3.jpg',
    description: 'Transforming user experiences',
  },
  {
    id: 4,
    name: 'David Martinez',
    role: 'Creative Director',
    company: 'DesignStudio Pro',
    image: 'https://randomuser.me/api/portraits/men/4.jpg',
    description: 'Crafting beautiful brands',
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    role: 'VP of Marketing',
    company: 'GrowthEngine Co.',
    image: 'https://randomuser.me/api/portraits/women/5.jpg',
    description: 'Scaling growth strategies',
  },
  {
    id: 6,
    name: 'James Wilson',
    role: 'Lead Engineer',
    company: 'DevOps Masters',
    image: 'https://randomuser.me/api/portraits/men/6.jpg',
    description: 'Building scalable systems',
  },
  {
    id: 7,
    name: 'Sophia Taylor',
    role: 'Data Scientist',
    company: 'Analytics Hub',
    image: 'https://randomuser.me/api/portraits/women/7.jpg',
    description: 'Unlocking insights from data',
  },
  {
    id: 8,
    name: 'Robert Brown',
    role: 'Business Strategist',
    company: 'Strategy First',
    image: 'https://randomuser.me/api/portraits/men/8.jpg',
    description: 'Driving business transformation',
  },
  {
    id: 9,
    name: 'Olivia Davis',
    role: 'UX Designer',
    company: 'UserFirst Design',
    image: 'https://randomuser.me/api/portraits/women/9.jpg',
    description: 'Creating delightful interfaces',
  },
];

const ContactUs: React.FC = () => (
  <section id="contact-form" className="relative min-h-screen overflow-hidden bg-black">
    <div className="grid grid-cols-1 lg:grid-cols-2">
      {/* Left side — orbital animation */}
      <div className="relative flex items-center justify-center">
        <OrbitalClientsAdvanced clients={customClients} showLogo={true} pauseOnHover={true} backgroundImage={contactUsBg} />
      </div>

      {/* Right side — form */}
      <div className="flex items-center justify-center bg-white px-4 py-7">
        <div className="mx-auto w-full max-w-2xl">
          <div className="mb-8">
            <h2 className="mb-6 font-righteous text-4xl text-gray-900">
              Ready To Build?{' '}
              <DynamicHeading
                text="Book a Strategy Call."
                className="text-2xl text-primary sm:text-3xl md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="0px"
                curveIntensity={0.05}
              />
            </h2>
            <p className="text-gray-600">
              Tell Us About Your Financial Infrastructure, Enterprise Software, Or AI Automation Project, And Our Team Will Respond Within One
              Business Day.
            </p>
          </div>

          <ContactForm variant="full" buttonLabel="Submit" />
        </div>
      </div>
    </div>
  </section>
);

export default ContactUs;
