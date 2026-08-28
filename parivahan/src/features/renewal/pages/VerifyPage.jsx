import { useState } from 'react';
import { ArrowRight, WarningCircle } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import FormHeading from '../../../components/forms/FormHeading.jsx';
import { useApplication } from '../../../app/providers/ApplicationProvider.jsx';
import { DEMO_LICENCE } from '../../../data/mock/mockApplication.js';

export default function VerifyPage() {
  const { app, verifyLicence, setStep, useDemoDetails } = useApplication();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [licenceNumber, setLicenceNumber] = useState(app.licenceNumber || '');
  const [dateOfBirth, setDateOfBirth] = useState(app.dateOfBirth || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!licenceNumber.trim() || !dateOfBirth) {
      setError('Enter both your licence number and date of birth to continue.');
      return;
    }
    verifyLicence(licenceNumber, dateOfBirth);
    setStep('details');
    navigate('/renew/details');
  };

  const handleDemo = () => {
    useDemoDetails();
    setLicenceNumber(DEMO_LICENCE);
    setDateOfBirth('1962-05-14');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormHeading
        title="Verify your licence"
        text="We will use these details to find your mock licence record."
      />
      <div className="field" data-guide-target="renew.licenceNumber">
        <label htmlFor="licence">Driving licence number</label>
        <input
          id="licence"
          value={licenceNumber}
          onChange={(e) => { setLicenceNumber(e.target.value.toUpperCase()); setError(''); }}
          placeholder={DEMO_LICENCE}
          autoComplete="off"
        />
        <small>Try {DEMO_LICENCE} for the demo.</small>
      </div>
      <div className="field" data-guide-target="renew.dateOfBirth">
        <label htmlFor="dob">Date of birth</label>
        <input
          id="dob"
          type="date"
          value={dateOfBirth}
          onChange={(e) => { setDateOfBirth(e.target.value); setError(''); }}
        />
      </div>
      <Button type="button" variant="quiet" className="demo-details" onClick={handleDemo}>
        Use demo details
      </Button>
      {error && (
        <p className="form-error" role="alert">
          <WarningCircle size={18} />{error}
        </p>
      )}
      <div className="form-actions">
        <Button type="submit" data-guide-target="renew.verifyNext">Verify licence <ArrowRight size={19} /></Button>
      </div>
    </form>
  );
}
