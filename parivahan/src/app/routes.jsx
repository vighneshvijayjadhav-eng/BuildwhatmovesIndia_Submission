import { createBrowserRouter } from 'react-router-dom';
import Layout from './Layout.jsx';
import Home from '../pages/Home.jsx';
import ServiceDirectory from '../features/services/ServiceDirectory.jsx';
import ServicePreview from '../features/services/ServicePreview.jsx';
import LLWizard from '../features/services/ll/LLWizard.jsx';
import EkycAuth from '../features/auth/EkycAuth.jsx';
import RenewalLayout from '../features/renewal/pages/RenewalLayout.jsx';
import VerifyPage from '../features/renewal/pages/VerifyPage.jsx';
import DetailsPage from '../features/renewal/pages/DetailsPage.jsx';
import MedicalPage from '../features/renewal/pages/MedicalPage.jsx';
import DocumentsPage from '../features/renewal/pages/DocumentsPage.jsx';
import PaymentPage from '../features/renewal/pages/PaymentPage.jsx';
import ConfirmationPage from '../features/renewal/pages/ConfirmationPage.jsx';
import ApplicationStatus from '../features/application-status/ApplicationStatus.jsx';
import Help from '../pages/Help.jsx';
import Accessibility from '../pages/Accessibility.jsx';

import ResumePage from '../pages/ResumePage.jsx';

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
