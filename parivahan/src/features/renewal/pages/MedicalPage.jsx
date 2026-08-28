import { ArrowRight, Heartbeat, CheckCircle, ArrowSquareOut } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import FormHeading from '../../../components/forms/FormHeading.jsx';
import { useApplication } from '../../../app/providers/ApplicationProvider.jsx';

export default function MedicalPage() {
  const { app, setStep } = useApplication();
  const navigate = useNavigate();

  const handleContinue = () => {
    setStep('documents');
    navigate('/renew/documents');
  };

  return (
    <>
      <FormHeading
        title="Medical requirement"
        text="This demo checks the requirement from your date of birth."
      />
      {app.medicalRequired ? (
        <div className="requirement required" data-guide-target="renew.medicalRequirement">
          <Heartbeat size={31} weight="duotone" />
          <div>
            <h3>Medical documentation is required</h3>
            <p>For this sample journey, a Form 1A document is needed before the application can continue. This is not medical advice.</p>
            <button className="text-link" onClick={() => navigate('/services/find-authorised-doctor')}>
              Find a doctor preview <ArrowSquareOut size={17} />
            </button>
          </div>
        </div>
      ) : (
        <div className="requirement clear" data-guide-target="renew.medicalRequirement">
          <CheckCircle size={31} weight="duotone" />
          <div>
            <h3>No medical document is required</h3>
            <p>Based on the mock details, you can continue to the document step.</p>
          </div>
        </div>
      )}
      <div className="form-actions">
        <Button onClick={handleContinue} data-guide-target="renew.medicalNext">Continue to documents <ArrowRight size={19} /></Button>
      </div>
    </>
  );
}
