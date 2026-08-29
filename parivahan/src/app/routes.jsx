import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layout from './Layout.jsx';

const Home = lazy(() => import('../pages/Home.jsx'));
const ServiceDirectory = lazy(() => import('../features/services/ServiceDirectory.jsx'));
const ServicePreview = lazy(() => import('../features/services/ServicePreview.jsx'));
const LLWizard = lazy(() => import('../features/services/ll/LLWizard.jsx'));
const EkycAuth = lazy(() => import('../features/auth/EkycAuth.jsx'));
const RenewalLayout = lazy(() => import('../features/renewal/pages/RenewalLayout.jsx'));
const VerifyPage = lazy(() => import('../features/renewal/pages/VerifyPage.jsx'));
const DetailsPage = lazy(() => import('../features/renewal/pages/DetailsPage.jsx'));
const MedicalPage = lazy(() => import('../features/renewal/pages/MedicalPage.jsx'));
const DocumentsPage = lazy(() => import('../features/renewal/pages/DocumentsPage.jsx'));
const PaymentPage = lazy(() => import('../features/renewal/pages/PaymentPage.jsx'));
const ConfirmationPage = lazy(() => import('../features/renewal/pages/ConfirmationPage.jsx'));
const ApplicationStatus = lazy(() => import('../features/application-status/ApplicationStatus.jsx'));
const Help = lazy(() => import('../pages/Help.jsx'));
const Accessibility = lazy(() => import('../pages/Accessibility.jsx'));
const ResumePage = lazy(() => import('../pages/ResumePage.jsx'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services', element: <ServiceDirectory /> },
      { path: 'auth/ekyc', element: <EkycAuth /> },
      { path: 'services/ll', element: <LLWizard /> },
      { path: 'services/:serviceId', element: <ServicePreview /> },
      {
        path: 'renew',
        element: <RenewalLayout />,
        children: [
          { index: true, element: <VerifyPage /> },
          { path: 'verify', element: <VerifyPage /> },
          { path: 'details', element: <DetailsPage /> },
          { path: 'medical', element: <MedicalPage /> },
          { path: 'documents', element: <DocumentsPage /> },
          { path: 'payment', element: <PaymentPage /> },
          { path: 'confirmation', element: <ConfirmationPage /> },
        ],
      },
      { path: 'status', element: <ApplicationStatus /> },
      { path: 'resume', element: <ResumePage /> },
      { path: 'help', element: <Help /> },
      { path: 'accessibility', element: <Accessibility /> },
    ],
  },
]);
