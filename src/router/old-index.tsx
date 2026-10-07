// import React from 'react';
// import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// import ErrorBoundary from '../components/common/ErrorBoundary';
// import { Layout } from '../components/layout/Layout';
// import { About } from '../pages/About';
// import { Careers } from '../pages/Careers';
// import { Contact } from '../pages/Contact';
// import { Home } from '../pages/Home';
// import { NotFound } from '../pages/NotFound';
// import { Portfolio } from '../pages/Portfolio';
// import { RemoteTeam } from '../pages/RemoteTeam';
// import { Ai } from '../pages/services/Ai';
// import { Consulting } from '../pages/services/Consulting';
// import { DataScience } from '../pages/services/DataScience';
// import { MachineLearning } from '../pages/services/MachineLearning';
// import { MobileApp } from '../pages/services/MobileApp';
// import { QualityAssurance } from '../pages/services/QualityAssurance';
// import { SocialMedia } from '../pages/services/SocialMedia';
// import { StaffAugmentation } from '../pages/StaffAugmentation';
// import { Uiux } from '../pages/services/Uiux';
// import { WebDevelopment } from '../pages/services/Web';
// import { Services } from '../pages/Services';

// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <Home />
//         </Layout>
//       </ErrorBoundary>
//     ),
//     errorElement: <NotFound />,
//   },
//   {
//     path: '/services',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <Services />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/portfolio',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <Portfolio />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/careers',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <Careers />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/about-us',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <About />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/remote-team',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <RemoteTeam />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/staff-augmentation',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <StaffAugmentation />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/about',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <About />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/contact-us',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <Contact />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },

//   // Services Sub-Routes
//   {
//     path: '/services/artificial-intelligence',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <Ai />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/services/consulting',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <Consulting />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/services/data-science',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <DataScience />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/services/machine-learning',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <MachineLearning />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/services/mobile-app-development',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <MobileApp />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/services/quality-assurance',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <QualityAssurance />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/services/social-media-marketing',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <SocialMedia />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/services/ui-ux-design',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <Uiux />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/services/website-development',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <WebDevelopment />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },
//   {
//     path: '/',
//     element: (
//       <ErrorBoundary>
//         <Layout>
//           <Home />
//         </Layout>
//       </ErrorBoundary>
//     ),
//   },

//   {
//     path: '*',
//     element: <NotFound />,
//   },
// ]);

// export const AppRouter: React.FC = () => {
//   return (
//     <RouterProvider
//       router={router}
//       future={{
//         v7_startTransition: true,
//       }}
//     />
//   );
// };
