import { RouterProvider } from 'react-router-dom';
import { ApplicationProvider } from './providers/ApplicationProvider.jsx';
import { GuidedModeProvider } from '../features/guided-mode/GuidedModeProvider.jsx';
import { router } from './routes.jsx';

export default function App() {
  return (
    <ApplicationProvider>
      <GuidedModeProvider>
        <RouterProvider router={router} />
      </GuidedModeProvider>
    </ApplicationProvider>
  );
}
