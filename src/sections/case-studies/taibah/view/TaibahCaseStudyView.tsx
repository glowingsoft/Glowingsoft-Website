import HeroSection from '../HeroSection';
import MeetSection from '../../shared/MeetSection';
import ProductOverviewSection from '../../shared/ScopeOverviewSection';
import FeaturesSection from '../../shared/FeaturesSection';
import IslamicCompanionSection from '../IslamicCompanionSection';
import CompanionOverviewSection from '../CompanionOverviewSection';
import ProjectInformationSection from '../../shared/ProjectInformationSection';
import ResearchProcessSection from '../ResearchProcessSection';
import MobileAppDesignSection from '../../shared/MobileAppDesignSection';
import PersonaSection from '../../shared/PersonaSection';
import AppDownloadSection from '../../shared/AppDownloadSection';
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
import FinalCtaSection from '../../shared/FinalCtaSection';

const TaibahCaseStudyView = () => {
  return (
    <div className="taibah-page">
      <HeroSection />
      <MeetSection {...meetSectionData} />
      <ProductOverviewSection {...scopeOverviewSectionData} />
      <FeaturesSection {...featuresSectionData} />
      <IslamicCompanionSection />
      <CompanionOverviewSection />
      <ProjectInformationSection {...projectInformationSectionData} />
      <ResearchProcessSection />
      <MobileAppDesignSection {...mobileAppDesignSectionData} />
      <PersonaSection {...personaSectionData} />
      <AppDownloadSection {...appDownloadSectionData} />
      <FinalCtaSection {...finalCtaSectionData} />
    </div>
  );
};

export default TaibahCaseStudyView;
