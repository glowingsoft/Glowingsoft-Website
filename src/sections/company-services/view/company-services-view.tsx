import React from 'react';
import OurExcellence from '../../../components/common/OurExcellence';
import ServicesCta from '../../../components/common/ServicesCta';
import ServicesBoxes from '../../../components/common/ServicesPageBoxes';
import TestimonialSlider from '../../../components/common/Testimonial';
import { ServiceConfig, servicesData } from '../../../data/ServicesData';
import AnimatedCards from '../AnimatedCards';
import AutomationFlow from '../AutomationFlow';
import AutomationTools from '../AutomationTools';
import EnterpriseCapabilities from '../EnterpriseCapabilities';
import ImageHeroSection from '../HeroSection';
import LookingToTransform from '../LookingToTransform';
import ServiceFAQ from '../ServiceFAQ';
import { serviceFAQData } from '../serviceFAQData';
import ServicesContactUs from '../ServicesContactUs';
import TechStack from '../techstack';
import { mobileServices, webServices } from './data';
import ProjectDetail from '../ProjectDetail';
import { TPLUS_ASSETS } from '../../case-studies/t-plus/assets';
import taibahLogo from '../../../assets/images/services/taibah-logo.png';
import taibahMockup from '../../../assets/images/services/taibah-mockup.png';
import journeyLogo from '../../../assets/images/services/journey-logo.png';
import journeyMockup from '../../../assets/images/services/journey-mockup.png';
import foxnoxLogo from '../../../assets/images/services/foxnox-logo.png';
import foxnoxMockup from '../../../assets/images/services/foxnox-mockup.png';

type Props = {
  serviceKey: any;
};

const CompanyServicesView: React.FC<Props> = ({ serviceKey }) => {
  const service: ServiceConfig = servicesData[serviceKey];
  if (!service) return <p>Service not found</p>;
  console.log('serviceKey', serviceKey);
  return (
    <>
      <ImageHeroSection {...service.hero} />
      <OurExcellence />
      <div id="learn-more"></div>
      <ServicesContactUs {...service.contact} />
      {(serviceKey === 'webDevelopment' || serviceKey === 'mobileAppDevelopment') && (
        <TechStack
          heading="Tech Stack"
          description="Explore our diverse tech stack that powers innovative solutions."
          services={serviceKey === 'webDevelopment' ? webServices : mobileServices}
        />
      )}
      <AnimatedCards {...service.animated} />
      <ServicesBoxes {...service.boxes} />

      {serviceKey === 'aiBusinessAutomation' && (
        <>
          <AutomationFlow />
          <AutomationTools />
        </>
      )}

      {serviceKey === 'enterpriseSoftware' && <EnterpriseCapabilities />}

      {serviceFAQData[serviceKey] && <ServiceFAQ faqs={serviceFAQData[serviceKey]} />}

      {serviceKey === 'AndroidDevelopment' && (
        <>
          <ProjectDetail
            mockup={TPLUS_ASSETS.tplusMockup}
            logo={TPLUS_ASSETS.logo}
            heading="T-PLUS"
            dynamicHeading="Mobile Banking App"
            themeColor="#1E2E8B"
            button={['Fintech', 'Mobile Banking']}
            description="T-PLUS is SomBank's secure mobile banking app, built to manage accounts, transfers, and payments with ease."
            features={['Secure Transactions', 'Bill Payments & Transfers', 'Seamless Mobile Banking']}
            url="/case-studies/sombank-tplus-mobile-application"
            logoClassName="h-10 w-auto object-contain"
          />
          <ProjectDetail
            mockup={taibahMockup}
            logo={taibahLogo}
            heading="Taibah AI"
            dynamicHeading="Mobile App"
            themeColor="#63a80f"
            button={['Islamic App', 'Islamic Knowledge']}
            description="Taibah AI is a modern Islamic mobile application designed to connect users with authentic spiritual guidance through advanced AI
                technology."
            features={['Authentic Spiritual Guidance', 'Interactive Islamic Experience', 'AI-Driven Assistance']}
            url="/case-studies/taibah-ai"
            reverse={true}
          />
        </>
      )}
      {serviceKey === 'IosDevelopment' && (
        <>
          <ProjectDetail
            mockup={TPLUS_ASSETS.tplusMockup}
            logo={TPLUS_ASSETS.logo}
            heading="T-PLUS"
            dynamicHeading="Mobile Banking App"
            themeColor="#1E2E8B"
            button={['Fintech', 'Mobile Banking']}
            description="T-PLUS is SomBank's secure mobile banking app, built to manage accounts, transfers, and payments with ease."
            features={['Secure Transactions', 'Bill Payments & Transfers', 'Seamless Mobile Banking']}
            url="/case-studies/sombank-tplus-mobile-application"
            logoClassName="h-10 w-auto object-contain"
          />
          <ProjectDetail
            mockup={taibahMockup}
            logo={taibahLogo}
            heading="Taibah AI"
            dynamicHeading="Mobile App"
            themeColor="#63a80f"
            button={['Islamic App', 'Islamic Knowledge']}
            description="Taibah AI is a modern Islamic mobile application designed to connect users with authentic spiritual guidance through advanced AI
                technology."
            features={['Authentic Spiritual Guidance', 'Interactive Islamic Experience', 'AI-Driven Assistance']}
            url="/case-studies/taibah-ai"
            reverse={true}
          />
        </>
      )}
      {serviceKey === 'ReactNative' && (
        <ProjectDetail
          mockup={journeyMockup}
          logo={journeyLogo}
          heading="Journey Start Now"
          dynamicHeading="Mobile App"
          themeColor="#33acf3"
          button={['Personal Growth', 'Goal Management']}
          description="Journey App is a personal growth and goal-setting platform designed to help users track progress, share achievements, and stay connected with their friends."
          features={['Goal Setting & Progress Tracking', 'Social & Collaborative Growth', 'Engaging & Inspiring Experience']}
          url="journey-start-now"
          comingSoon={true}
        />
      )}
      {serviceKey === 'ReactNative' && (
        <ProjectDetail
          mockup={foxnoxMockup}
          logo={foxnoxLogo}
          themeColor="#bd2e52"
          heading="Foxnox"
          dynamicHeading="Mobile App"
          button={['Social Meetups', 'Nightlife Discovery']}
          description="FoxNox is your ultimate nightlife guide, designed to bring you closer to the pulse of the city after dark. Discover the hottest clubs, exclusive events, and unforgettable party experiences all in one place."
          features={['Nightlife Discovery', 'Immersive Experience', 'All-in-One Nightlife Guide']}
          url="foxnox"
           reverse={true}
          comingSoon={true}
        />
      )}
      <LookingToTransform {...service.transform} />
      <TestimonialSlider />
      <ServicesCta />
    </>
  );
};

export default CompanyServicesView;
