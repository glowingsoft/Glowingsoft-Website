import ContactUs from '../../../components/common/ContactUs';
import OurExcellence from '../../../components/common/OurExcellence';
import { useNavigation } from '../../../hooks/useNavigation';
import ImageHeroSection from '../../company-services/HeroSection';
import careersImage from '../../../assets/images/heroSection/main/careers.webp';
import ApplyNow from '../ApplyNow';
import CareerCta from '../CareerCta';

const CareersView = () => {
  const { scrollToContactForm } = useNavigation();

  return (
    <>
      <ImageHeroSection
        initialHeading="Grow with"
        highlightHeading="Innovation"
        secondPartHeading=""
        description="Join the Glowingsoft team and be part of a culture that thrives on
              creativity, collaboration, and real-world impact. We're shaping
              the future of technology—one project, one career at a time."
        imageUrl={careersImage}
        learnMore={false}
        onCtaClick={scrollToContactForm}
      />
      <OurExcellence />
      <CareerCta />
      <ApplyNow />
      <ContactUs />
    </>
  );
};

export default CareersView;
