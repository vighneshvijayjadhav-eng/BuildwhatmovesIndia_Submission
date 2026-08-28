import { Outlet } from 'react-router-dom';
import { ShieldCheck, Info } from '@phosphor-icons/react';
import JourneyProgress from '../../../components/feedback/JourneyProgress.jsx';
import { useApplication } from '../../../app/providers/ApplicationProvider.jsx';

export default function RenewalLayout() {
  const { app } = useApplication();
  return (
    <section className="renewal shell">
      <JourneyProgress step={app.step} />
      <div className="renewal-layout">
        <aside className="renewal-aside">
          <span className="aside-icon"><ShieldCheck size={28} weight="duotone" /></span>
          <h2>Renew your driving licence</h2>
          <p>All information in this concept is synthetic. No government systems are connected.</p>
          <div className="aside-help">
            <Info size={19} />
            <span>Need help? Open Guided Mode at any time.</span>
          </div>
        </aside>
        <div className="form-surface">
          <Outlet />
        </div>
      </div>
    </section>
  );
}
