import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Timer, WarningCircle, CheckCircle, SignIn } from '@phosphor-icons/react';
import PageIntro from '../components/layout/PageIntro.jsx';
import Button from '../components/ui/Button.jsx';
import { useApplication } from '../app/providers/ApplicationProvider.jsx';
import { getStepLabel, STEP_ORDER } from '../data/workflows/renewLicence.js';

export default function ResumePage() {
  const navigate = useNavigate();
  const { app, setStep } = useApplication();
  const [refInput, setRefInput] = useState('');
  const [error, setError] = useState('');
  const [found, setFound] = useState(false);

  const handleSearch = () => {
    if (!refInput.trim()) {
      setError('Enter your application reference number.');
      return;
    }
    // Mock verification: accept any reference that matches the current app or a demo pattern
    if (refInput === app.id || refInput.startsWith('PARIWAHAN-')) {
      setFound(true);
      setError('');
    } else {
      setError('No saved application found with that reference. Try ' + app.id + ' for the demo.');
      setFound(false);
    }
  };

  const handleContinue = () => {
    // Navigate to the saved step
    const savedStep = app.step;
    if (STEP_ORDER.includes(savedStep)) {
      if (savedStep === 'confirmation') {
        navigate('/status');
      } else {
        navigate('/renew/' + savedStep);
      }
    } else {
      navigate('/renew');
    }
  };

  const handleStartOver = () => {
    navigate('/renew');
  };

  return (
    <PageIntro title="Resume your application" text="Enter your reference number to find a saved mock application.">
      <div style={{ maxWidth: 700 }}>
        <div className="field">
          <label htmlFor="ref">Application reference number</label>
          <input
            id="ref"
            value={refInput}
            onChange={(e) => { setRefInput(e.target.value.toUpperCase()); setError(''); }}
            placeholder="e.g. PARIWAHAN-26-7841"
            autoComplete="off"
          />
          <small>Try {app.id} for the demo.</small>
        </div>
        {error && (
          <p className="form-error" role="alert">
            <WarningCircle size={18} />{error}
          </p>
        )}
        <div className="form-actions">
          <Button onClick={handleSearch}>
            <SignIn size={19} />Find application
          </Button>
        </div>

        {found && (
          <div className="status-card" style={{ marginTop: 28 }}>
            <div className="status-top">
              <div>
                <p className="eyebrow">Application {app.id}</p>
                <h2>Driving licence renewal</h2>
              </div>
              <span className={app.step === 'confirmation' ? 'status-chip submitted' : 'status-chip'}>
                {app.step === 'confirmation' ? 'Submitted' : 'In progress'}
              </span>
            </div>
            <div style={{ margin: '20px 0', display: 'flex', alignItems: 'center', gap: 12, padding: 16, background: '#effaf4', borderRadius: 10, color: '#147a4d' }}>
              <CheckCircle size={28} weight="duotone" />
              <div>
                <strong>Saved step: {getStepLabel(app.step)}</strong>
                <p style={{ margin: '4px 0 0', fontSize: 13 }}>Last updated: {app.updatedAt ? new Date(app.updatedAt).toLocaleDateString('en-IN') : 'Recently'}</p>
              </div>
            </div>
            <div className="form-actions">
              <Button onClick={handleContinue}>
                Continue where I left off <ArrowRight size={19} />
              </Button>
              <Button variant="secondary" onClick={handleStartOver}>
                Start a new application
              </Button>
            </div>
          </div>
        )}
      </div>
    </PageIntro>
  );
}
