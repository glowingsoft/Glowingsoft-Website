import React from 'react';
import { homepageServiceGroupsData } from '../../../data/MockData';
import { useNavigation } from '../../../hooks/useNavigation';
import ImageHeroSection from '../../company-services/HeroSection';
const heroImage = '/images/hero-home.webp';

const ClientLogoMarquee = React.lazy(() => import('../../../components/common/ClientLogoMarquee'));
const ContactUs = React.lazy(() => import('../../../components/common/ContactUs'));
const ServicesWeOffer = React.lazy(() => import('../../../components/common/ServicesWeOffer'));
const TestimonialSlider = React.lazy(() => import('../../../components/common/Testimonial'));
const CaseStudiesCta = React.lazy(() => import('../CaseStudiesCta'));
const DevelopmentProcess = React.lazy(() => import('../DevelopmentProcess'));
const EmpoweringVision = React.lazy(() => import('../EmpoweringVision'));
const FeaturedProducts = React.lazy(() => import('../FeaturedProducts'));
const HomeSEOContent = React.lazy(() => import('../HomeSEOContent'));
const IndustryExpertise = React.lazy(() => import('../IndustryExpertise'));
const Portfolio = React.lazy(() => import('../Portfolio'));
const TrustSection = React.lazy(() => import('../TrustSection'));
const WhyCta = React.lazy(() => import('../WhyCta'));
const WhyGlowingsoftTechnologies = React.lazy(() => import('../WhyGlowingsoftTechnologies'));

const HomeView = () => {
  const { scrollToContactForm } = useNavigation();

  return (
    <>
      <ImageHeroSection
        initialHeading="Secure Financial Infrastructure &"
        highlightHeading="Enterprise Software"
        secondPartHeading="Built to Scale"
        description="Glowingsoft Technologies builds secure digital banking platforms,
              payment systems, enterprise software, and AI-powered business
              systems for financial institutions, logistics companies, and
              growing enterprises. We help CEOs, CTOs, and product leaders
              turn complex financial and operational challenges into
              reliable, scalable technology."
        imageUrl={heroImage}
        learnMore={false}
        ctaLabel="Book a Strategy Call"
        onCtaClick={scrollToContactForm}
      />
      <TrustSection />
      <ClientLogoMarquee />
      <EmpoweringVision />
      <IndustryExpertise />
      <ServicesWeOffer
        heading="Core"
        customHeading="Services"
        description="We don't sell technology stacks. We solve business problems, and here's how Glowingsoft helps financial institutions, enterprises, and growing companies move faster."
        data={homepageServiceGroupsData}
      />
      <WhyGlowingsoftTechnologies />
      <FeaturedProducts />
      <CaseStudiesCta />
      <DevelopmentProcess />
      <Portfolio />
      <WhyCta />
      <TestimonialSlider />
      <HomeSEOContent />
      <ContactUs />
    </>
  );
};

export default HomeView;
