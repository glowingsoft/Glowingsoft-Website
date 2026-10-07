import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ErrorBoundary from '../components/common/ErrorBoundary';
import LoadingScreen2 from '../components/common/LoadingScreen';
import { Layout } from '../components/layout/Layout';
import BlogDetailsPage from '../pages/BlogDetails';
import CaseStudyPage from '../pages/CaseStudy';
import { NotFound } from '../pages/NotFound';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import AndroidDevelopment from '../pages/services/Android';
import CodeIgniter from '../pages/services/CodeIgniter';
import IosDevelopment from '../pages/services/Ios';
import Laravel from '../pages/services/Laravel';
import MeanStack from '../pages/services/MeanStack';
import MernStack from '../pages/services/MernStack';
import ReactNative from '../pages/services/ReactNative';
import Seo from '../pages/services/Seo';
import SocialEngine from '../pages/services/SocialEngine';
import Terms from '../pages/Terms';

// Lazy imports for pages
const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const Careers = lazy(() => import('../pages/Careers'));
const JobDetails = lazy(() => import('../pages/JobDetails'));
const Contact = lazy(() => import('../pages/Contact'));
const Portfolio = lazy(() => import('../pages/Portfolio'));
const CaseStudies = lazy(() => import('../pages/CaseStudies'));
const CaseStudiesIndex = lazy(() => import('../pages/CaseStudiesIndex'));
const TaibahCaseStudy = lazy(() => import('../pages/TaibahCaseStudy'));
const RemoteTeam = lazy(() => import('../pages/RemoteTeam'));
const StaffAugmentation = lazy(() => import('../pages/StaffAugmentation'));
const Services = lazy(() => import('../pages/Services'));
const Products = lazy(() => import('../pages/Products'));
const ProductDetail = lazy(() => import('../pages/ProductDetail'));

// Services Subpages
const Ai = lazy(() => import('../pages/services/Ai'));
const Consulting = lazy(() => import('../pages/services/Consulting'));
const DataScience = lazy(() => import('../pages/services/DataScience'));
const MachineLearning = lazy(() => import('../pages/services/MachineLearning'));
const MobileApp = lazy(() => import('../pages/services/MobileApp'));
const QualityAssurance = lazy(() => import('../pages/services/QualityAssurance'));
const SocialMedia = lazy(() => import('../pages/services/SocialMedia'));
const Uiux = lazy(() => import('../pages/services/Uiux'));
const WebDevelopment = lazy(() => import('../pages/services/Web'));

// FinTech / Enterprise positioning — new dedicated pages
const FintechMobileApp = lazy(() => import('../pages/services/FintechMobileApp'));
const EnterpriseSoftware = lazy(() => import('../pages/services/EnterpriseSoftware'));
const MobilePlatforms = lazy(() => import('../pages/services/MobilePlatforms'));
const ProductInterfaceDesign = lazy(() => import('../pages/services/ProductInterfaceDesign'));
const QualityAssuranceReliability = lazy(() => import('../pages/services/QualityAssuranceReliability'));
const DigitalTransformationConsulting = lazy(() => import('../pages/services/DigitalTransformationConsulting'));
const BusinessIntelligence = lazy(() => import('../pages/services/BusinessIntelligence'));
const PredictiveAnalyticsMachineLearning = lazy(() => import('../pages/services/PredictiveAnalyticsMachineLearning'));
const AiBusinessAutomation = lazy(() => import('../pages/services/AiBusinessAutomation'));

const withWrapper = (Component: React.FC) => (
  <ErrorBoundary>
    <Layout>
      <Suspense fallback={<LoadingScreen2 />}>
        <Component />
      </Suspense>
    </Layout>
  </ErrorBoundary>
);

const router = createBrowserRouter([
  { path: '/', element: withWrapper(Home), errorElement: <NotFound /> },
  { path: '/about-us', element: withWrapper(About) },
  { path: '/careers', element: withWrapper(Careers) },
  { path: '/terms', element: withWrapper(Terms) },
  { path: '/privacy-policy', element: withWrapper(PrivacyPolicy) },
  { path: '/job-details/:jobId', element: withWrapper(JobDetails) },
  { path: '/contact-us', element: withWrapper(Contact) },
  { path: '/portfolio', element: withWrapper(Portfolio) },
  { path: '/case-studies', element: withWrapper(CaseStudiesIndex) },
  {
    path: '/case-studies/sombank-tplus-mobile-application',
    element: withWrapper(CaseStudies),
  },
  { path: '/case-studies/taibah-ai', element: withWrapper(TaibahCaseStudy) },
  { path: '/remote-team', element: withWrapper(RemoteTeam) },
  { path: '/staff-augmentation', element: withWrapper(StaffAugmentation) },
  { path: '/services', element: withWrapper(Services) },
  { path: '/products', element: withWrapper(Products) },
  { path: '/products/:slug', element: withWrapper(ProductDetail) },
  { path: '/blog', element: withWrapper(Services) },
  { path: '/blog/:id', element: withWrapper(BlogDetailsPage) },
  { path: '/case-study/:id', element: withWrapper(CaseStudyPage) },

  // Services sub-routes
  { path: '/website-development', element: withWrapper(WebDevelopment) },
  { path: '/mobile-app-development', element: withWrapper(MobileApp) },
  { path: '/ui-ux-design', element: withWrapper(Uiux) },
  { path: '/social-media-marketing', element: withWrapper(SocialMedia) },
  { path: '/seo-marketing', element: withWrapper(Seo) },
  { path: '/quality-assurance', element: withWrapper(QualityAssurance) },
  { path: '/consulting', element: withWrapper(Consulting) },
  { path: '/data-science', element: withWrapper(DataScience) },
  { path: '/machine-learning', element: withWrapper(MachineLearning) },
  { path: '/artificial-intelligence', element: withWrapper(Ai) },

  { path: '/website-development/mern-stack', element: withWrapper(MernStack) },
  { path: '/website-development/mean-stack', element: withWrapper(MeanStack) },
  { path: '/website-development/php/laravel', element: withWrapper(Laravel) },
  { path: '/website-development/php/codeigniter', element: withWrapper(CodeIgniter) },
  { path: '/website-development/php/social-engine', element: withWrapper(SocialEngine) },
  { path: '/mobile-app-development/android', element: withWrapper(AndroidDevelopment) },
  { path: '/mobile-app-development/ios', element: withWrapper(IosDevelopment) },
  { path: '/mobile-app-development/react-native', element: withWrapper(ReactNative) },

  // FinTech / Enterprise positioning — new dedicated pages
  { path: '/fintech-mobile-app-development', element: withWrapper(FintechMobileApp) },
  { path: '/enterprise-software-development', element: withWrapper(EnterpriseSoftware) },
  { path: '/mobile-platforms', element: withWrapper(MobilePlatforms) },
  { path: '/product-interface-design', element: withWrapper(ProductInterfaceDesign) },
  { path: '/quality-assurance-reliability', element: withWrapper(QualityAssuranceReliability) },
  { path: '/digital-transformation-consulting', element: withWrapper(DigitalTransformationConsulting) },
  { path: '/business-intelligence-dashboards', element: withWrapper(BusinessIntelligence) },
  { path: '/predictive-analytics-machine-learning', element: withWrapper(PredictiveAnalyticsMachineLearning) },
  { path: '/ai-business-automation', element: withWrapper(AiBusinessAutomation) },

  { path: '*', element: <NotFound /> },
]);

export const AppRouter: React.FC = () => (
  <RouterProvider
    router={router}
    future={{
      v7_startTransition: true,
    }}
  />
);
