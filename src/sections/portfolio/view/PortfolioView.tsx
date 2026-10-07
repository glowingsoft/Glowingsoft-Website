import ContactUs from '../../../components/common/ContactUs';
import OurExcellence from '../../../components/common/OurExcellence';
import ServicesWeOffer from '../../../components/common/ServicesWeOffer';
import TestimonialSlider from '../../../components/common/Testimonial';
import { industriesWeServeData } from '../../../data/MockData';
import { useNavigation } from '../../../hooks/useNavigation';
import ImageHeroSection from '../../company-services/HeroSection';
import portfolioImage from '../../../assets/images/heroSection/main/portfolio.webp';
import Portfolio from '../../home/Portfolio';
// import HeroSection from '../HeroSection';
import Overview from '../Overview';
import PortfolioExpertise from '../PortfolioExpertise';
import '../style.css';

const PortfolioView = () => {
  const { scrollToContactForm } = useNavigation();

  return (
    <>
      {/* <HeroSection /> */}
      <ImageHeroSection
        initialHeading="Transforming Ideas into Intelligent"
        highlightHeading="Digital Solutions"
        secondPartHeading=""
        description="At Glowingsoft, we craft scalable, secure, and performance-driven
              web, mobile, and AI-powered solutions tailored to your business
              goals — whether you're a startup or an enterprise."
        imageUrl={portfolioImage}
        // imageClassName="portfolioSectionBg"
        learnMore={false}
        onCtaClick={scrollToContactForm}
      />
      <OurExcellence />
      <Overview />
      <PortfolioExpertise />
      <ServicesWeOffer
        heading="Industries We"
        customHeading="Serve"
        description="Empowering diverse industries with tailored mobile solutions designed to drive innovation, efficiency, and exceptional user experiences."
        data={industriesWeServeData}
      />
      <Portfolio />
      <TestimonialSlider />
      <ContactUs />
    </>
  );
};

export default PortfolioView;
