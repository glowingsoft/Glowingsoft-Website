import caseStudiesImage from '../../../assets/images/heroSection/main/portfolio.webp';
import ContactUs from '../../../components/common/ContactUs';
import OurExcellence from '../../../components/common/OurExcellence';
import TestimonialSlider from '../../../components/common/Testimonial';
import { useNavigation } from '../../../hooks/useNavigation';
import ImageHeroSection from '../../company-services/HeroSection';
import CaseStudiesGrid from '../CaseStudiesGrid';

const CaseStudiesView = () => {
  const { scrollToContactForm } = useNavigation();

  return (
    <>
      <ImageHeroSection
        initialHeading="Real Results,"
        highlightHeading="Real Impact"
        secondPartHeading=""
        description="Explore how Glowingsoft has helped startups and enterprises turn ambitious ideas into successful, scalable digital products."
        imageUrl={caseStudiesImage}
        learnMore={false}
        onCtaClick={scrollToContactForm}
      />
      <OurExcellence />
      <CaseStudiesGrid />
      <TestimonialSlider />
      <ContactUs />
    </>
  );
};

export default CaseStudiesView;
