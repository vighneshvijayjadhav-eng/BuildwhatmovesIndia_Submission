import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, ClipboardText, Compass, MagnifyingGlass, Timer } from '@phosphor-icons/react';
import Button from '../components/ui/Button.jsx';
import { useApplication } from '../app/providers/ApplicationProvider.jsx';
import { useGuidedMode } from '../features/guided-mode/GuidedModeProvider.jsx';
import { getStepLabel } from '../data/workflows/renewLicence.js';

export default function Home() {
  const navigate = useNavigate();
  const { app, startRenewal } = useApplication();
  const { openPanel } = useGuidedMode();

  const handleRenewal = () => {
    startRenewal();
    navigate('/renew');
  };

  const handleGuidedRenewal = () => {
    startRenewal();
    navigate('/renew');
  };

  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Fictional citizen service concept</p>
            <h1>Driving services,<br />made <em>simpler.</em></h1>
            <p className="hero-lede">Find the right task, understand each step, and stay in control of your application.</p>
            <div className="hero-actions">
              <Button onClick={handleRenewal}><ClipboardText size={20} />Renew my licence</Button>
              <Button variant="secondary" onClick={openPanel}><Compass size={20} />Try Guided Mode</Button>
            </div>
          </div>
          <div className="hero-visual-stack">
            <img
              className="hero-photo"
              src="/hero-indian-road.jpg"
              alt="Indian road scene"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <div className="hero-preview" aria-label="Renewal journey preview">
              <div className="road-line" />
              <p className="preview-label">Your service journey</p>
              <h2>Renew driving licence</h2>
              <div className="preview-steps">
                <span className="done"><Check size={15} />Licence verified</span>
                <span className="now">Confirm details</span>
                <span>Documents</span>
                <span>Payment</span>
              </div>
              <Button className="preview-button" variant="secondary" onClick={handleRenewal}>
                Continue journey <ArrowRight size={18} />
              </Button>
              <p className="mock-caption">Sample application {app.id}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-section">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">Start with a task</p>
            <h2>What would you like to do?</h2>
          </div>
          <div className="quick-actions">
            <button onClick={handleRenewal}>
              <ClipboardText size={27} /><span>Renew my licence</span><ArrowRight size={20} />
            </button>
            <button onClick={() => navigate('/status')}>
              <Timer size={27} /><span>Track application</span><ArrowRight size={20} />
            </button>
            <button onClick={() => navigate('/services')}>
              <MagnifyingGlass size={27} /><span>Explore all services</span><ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="home-content shell">
        <div className="service-feature">
          <div>
            <h2>One journey, with support when you need it.</h2>
            <p>Guided Mode points to the next action on the page. It never takes decisions or replaces the form.</p>
            <button className="text-link" onClick={openPanel}>
              See how Guided Mode works <ArrowRight size={17} />
            </button>
          </div>
          <div className="guide-explainer">
            <Compass size={32} weight="duotone" />
            <strong>Contextual guidance</strong>
            <span>Clear instructions, direct targets, and a stop button at every step.</span>
          </div>
        </div>
        <div className="continue-card">
          <div>
            <p className="eyebrow">Saved mock application</p>
            <h2>Pick up where you left off</h2>
            <p>
              {app.step === 'verify'
                ? 'Your renewal has not started yet.'
                : `You are ready to continue at ${getStepLabel(app.step)}.`}
            </p>
          </div>
          <Button variant="secondary" onClick={() => navigate('/renew')}>
            Continue application <ArrowRight size={19} />
          </Button>
        </div>
      </section>
    </>
  );
}
