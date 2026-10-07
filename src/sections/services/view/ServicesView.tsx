import ContactUs from '../../../components/common/ContactUs';
import OurExcellence from '../../../components/common/OurExcellence';
import ServicesWeOfferV2 from '../../../components/common/ServicesWeOfferV2';
import TestimonialSlider from '../../../components/common/Testimonial';
import { useNavigation } from '../../../hooks/useNavigation';
import ImageHeroSection from '../../company-services/HeroSection';
import servicesImage from '../../../assets/images/heroSection/main/services.webp';
import AdvancedComputer from '../AdvancedComputer';
import Expertise from '../Expertise';
// import HeroSection from '../HeroSection';
import ServiceLinksDirectory from '../ServiceLinksDirectory';
import TransformativeSection from '../TransformativeSection';
import TrustedByClient from '../TrustedByClient';

const ServicesView = () => {
  const { scrollToContactForm } = useNavigation();

  return (
    <>
      {/* <HeroSection /> */}
      <ImageHeroSection
        initialHeading="Financial Software, Enterprise Systems"
        highlightHeading="& AI Solutions"
        secondPartHeading=""
        description="At Glowingsoft, we build secure fintech, banking, and enterprise
              software — scalable, compliant, and engineered for real
              transaction volume. From digital banking platforms to
              AI-powered business systems, we help financial institutions
              and growing enterprises turn complex challenges into reliable
              technology."
        imageUrl={servicesImage}
        // imageClassName="servicesSectionBg"
        learnMore={false}
        onCtaClick={scrollToContactForm}
      />
      <OurExcellence />
      <TransformativeSection />
      <Expertise />
      <AdvancedComputer />
      <ServicesWeOfferV2 />
      <TrustedByClient />
      <TestimonialSlider
        headingText="What Our Customers"
        headingDynamicWord="Have to Say"
        desc="Our success is measured by our partners's satisfaction. We strive to exceed expectations with every project."
      />
      <ServiceLinksDirectory />
      <ContactUs />
    </>
  );
};

export default ServicesView;
