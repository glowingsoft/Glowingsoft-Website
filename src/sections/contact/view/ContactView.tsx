import { useEffect } from 'react';
// import ClientLogoMarquee from '../../../components/common/ClientLogoMarquee';
import OurExcellence from '../../../components/common/OurExcellence';
import TestimonialSlider from '../../../components/common/Testimonial';
import ImageHeroSection from '../../company-services/HeroSection';
import contactImage from '../../../assets/images/heroSection/main/contact-us.webp';
import CustomContactUs from '../ContactUs';
import '../style.css';
import { useLocation } from 'react-router-dom';

const ContactView = () => {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollToForm?: boolean } | null;
    if (location.hash === '#contact-form' || state?.scrollToForm) {
      const section = document.getElementById('contact-form');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location]);

  return (
    <>
      <ImageHeroSection
        initialHeading="Flexible Talent"
        highlightHeading="Scalable"
        secondPartHeading="Success"
        description="At Glowingsoft, our staff augmentation services help you instantly
              extend your team with skilled developers, designers, and
              engineers—on-demand and aligned with your project goals."
        imageUrl={contactImage}
        learnMore={false}
      />
      <div className="pb-8">
        <OurExcellence />
      </div>
      {/* <ClientLogoMarquee /> */}
      <div id="contact-form">
        <CustomContactUs />
      </div>
      <TestimonialSlider />
    </>
  );
};

export default ContactView;
