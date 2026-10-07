import OurExcellence from '../../../components/common/OurExcellence';
import TestimonialSlider from '../../../components/common/Testimonial';
import ImageHeroSection from '../../company-services/HeroSection';
import aboutImage from '../../../assets/images/heroSection/main/about-us.webp';
import Crafting from '../Crafting';
import TimelineInnovation from '../TimelineInovation';
import Vision from '../Vision';

const AboutView = () => {
  return (
    <>
      <ImageHeroSection
        initialHeading="Empowering Ideas,"
        highlightHeading="Engineering"
        secondPartHeading="Success"
        description="At Glowingsoft, we blend engineering discipline with deep
              domain knowledge in fintech, banking, and enterprise software.
              From regulated financial institutions to fast-growing
              enterprises, we help businesses turn complex challenges into
              reliable, scalable technology."
        imageUrl={aboutImage}
        learnMore={false}
      />
      <OurExcellence />
      <TimelineInnovation />
      <Crafting />
      <Vision />
      <TestimonialSlider />
    </>
  );
};

export default AboutView;
