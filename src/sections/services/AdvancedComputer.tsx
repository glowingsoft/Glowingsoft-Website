import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import { Icon } from '@iconify/react';
import { useNavigation } from '../../hooks/useNavigation';

const AdvancedComputer = () => {
  const { navigateToContact } = useNavigation();

  const aiConsultingServices = [
    'Industry-Specific AI Consulting',
    'Smart Image & Video Annotation Services',
    'AI-Powered Visual Diagnostics',
    'Real-Time Object Detection & Tracking',
    'Facial Recognition & Authentication',
    'Computer Vision For Field Operations & Automation',
  ];
  return (
    <section className="text-gray-600">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-12 sm:px-0 sm:py-16 md:flex-row">
        <div className="mb-16 flex flex-col items-center text-center md:mb-0 md:w-1/2 md:items-start md:pr-16 md:text-left lg:flex-grow lg:pr-24">
          <h2 className="mb-8 max-w-md font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
            Advanced Computer Vision Consulting{' '}
            <DynamicHeading
              text="Using AI/ML"
              className="text-2xl text-primary sm:text-3xl md:text-4xl"
              strokeColor="#D50000"
              underlineOffset="0px"
            />
          </h2>

          <p className="text-md sm:text-md mx-auto mb-5 max-w-5xl leading-7 tracking-wide text-gray-500">
            At{' '}
            <span className="font-semibold text-primary">
              Glowingsoft Technologies
            </span>
            , we harness the power of computer vision — a vital component of
            AI/ML — to deliver innovative, value-driven solutions that go beyond
            traditional boundaries. By leveraging advanced machine learning and
            deep learning frameworks, we help businesses unlock the true
            potential of visual data. Our goal isn’t just to replicate human
            vision — it’s to enhance it, enabling smarter decision-making,
            real-time analysis, and transformative user experiences.
          </p>

          <div className="mb-6 space-y-2.5">
            {aiConsultingServices.map((service, index) => (
              <p
                key={index}
                className="flex items-center justify-start gap-x-2 text-gray-500"
              >
                <Icon
                  icon="hugeicons:tick-02"
                  className="h-5 w-5 text-primary"
                />
                <span className="text-start">{service}</span>
              </p>
            ))}
          </div>

          <Button
            variant="primary"
            onClick={navigateToContact}
            className="px-7 py-3"
          >
            Start Chat
          </Button>
        </div>

        <div className="w-5/6 md:w-1/2 lg:w-full lg:max-w-lg">
          <img loading="lazy"
            className="rounded object-cover object-center"
            alt="Computer vision AI/ML consulting illustration"
            src="https://cdn.shopify.com/s/files/1/0704/6378/2946/files/Group_1686555430.webp?v=1755673955"
          />
        </div>
      </div>
    </section>
  );
};

export default AdvancedComputer;
