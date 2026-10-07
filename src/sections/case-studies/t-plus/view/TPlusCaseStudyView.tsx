import AppDownloadSection from '../../shared/AppDownloadSection';
import AppNavigationFlowSection from '../AppNavigationFlowSection';
import ApplicationShowcaseSection from '../ApplicationShowcaseSection';
import ClientFeedbackSection from '../ClientFeedbackSection';
import DesignSystemSection from '../DesignSystemSection';
import FeaturesSection from '../../shared/FeaturesSection';
import FinalCtaSection from '../../shared/FinalCtaSection';
import HeroSection from '../HeroSection';
import MeetSection from '../../shared/MeetSection';
import MobileAppDesignSection from '../../shared/MobileAppDesignSection';
import PersonaSection from '../../shared/PersonaSection';
import ProjectInformationSection from '../../shared/ProjectInformationSection';
import ProductOverviewSection from '../ProductOverviewSection';
import ReimaginingBankingSection from '../../shared/ScopeOverviewSection';
import {
  appDownloadSectionData,
  featuresSectionData,
  finalCtaSectionData,
  meetSectionData,
  mobileAppDesignSectionData,
  personaSectionData,
  projectInformationSectionData,
  scopeOverviewSectionData,
} from '../data';
import '../style.css';

const TPlusCaseStudyView = () => {
  return (
    <div className="tplus-page">
      <HeroSection />
      <MeetSection {...meetSectionData} />
      <ProductOverviewSection />
      <ReimaginingBankingSection {...scopeOverviewSectionData} />
      <FeaturesSection {...featuresSectionData} />
      <ApplicationShowcaseSection />
      <MobileAppDesignSection {...mobileAppDesignSectionData} />
      <ProjectInformationSection {...projectInformationSectionData} />
      <AppNavigationFlowSection />
      <DesignSystemSection />
      <PersonaSection {...personaSectionData} />
      <AppDownloadSection {...appDownloadSectionData} />
      <ClientFeedbackSection />
      <FinalCtaSection {...finalCtaSectionData} />
    </div>
  );
};

export default TPlusCaseStudyView;
