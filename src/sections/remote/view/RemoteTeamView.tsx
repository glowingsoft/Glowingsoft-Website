import ContactUs from '../../../components/common/ContactUs';
import OurExcellence from '../../../components/common/OurExcellence';
import TestimonialSlider from '../../../components/common/Testimonial';
import { useNavigation } from '../../../hooks/useNavigation';
import ImageHeroSection from '../../company-services/HeroSection';
import remoteTeamImage from '../../../assets/images/heroSection/main/remote-team.webp';
import BuildYourDream from '../BuildYourDream';
import ScaleSection from '../ScaleSection';
import TopQuality from '../TopQuality';
import WhatYourGet from '../WhatYourGet';
import WhyCompaniesChoose from '../WhyCompaniesChoose';
import '../style.css';

const RemoteTeamView = () => {
  const { scrollToContactForm } = useNavigation();

  return (
    <>
      <ImageHeroSection
        initialHeading="Scale Your"
        highlightHeading="Development"
        secondPartHeading="Team with Ease"
        description="Glowingsoft connects you with expert, pre-vetted developers who
              integrate seamlessly into your workflow — delivering results
              without the hiring hassle."
        imageUrl={remoteTeamImage}
        learnMore={false}
        onCtaClick={scrollToContactForm}
      />
      <OurExcellence />
      <ScaleSection />
      <WhyCompaniesChoose />
      <BuildYourDream />
      <TopQuality />
      <WhatYourGet />
      <TestimonialSlider />
      <ContactUs />
    </>
  );
};

export default RemoteTeamView;
