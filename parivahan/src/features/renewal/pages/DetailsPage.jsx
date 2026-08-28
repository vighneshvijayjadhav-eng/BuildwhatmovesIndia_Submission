import { ArrowRight } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import FormHeading from '../../../components/forms/FormHeading.jsx';
import { useApplication } from '../../../app/providers/ApplicationProvider.jsx';

export default function DetailsPage() {
  const { app, setStep } = useApplication();
  const navigate = useNavigate();

  const handleContinue = () => {
    setStep('medical');
    navigate('/renew/medical');
  };

  return (
    <>
      <FormHeading
        title="Confirm your details"
        text="Review the mock record below before continuing."
      />
      <dl className="details-list" data-guide-target="renew.detailsReview">
        <div><dt>Full name</dt><dd>{app.name}</dd></div>
        <div><dt>Licence number</dt><dd>{app.licenceNumber}</dd></div>
        <div><dt>Date of birth</dt><dd>{app.dateOfBirth}</dd></div>
        <div><dt>Address</dt><dd>{app.address}</dd></div>
        <div><dt>Vehicle class</dt><dd>{app.licenceClasses}</dd></div>
      </dl>
      <div className="callout">
        <span className="callout-icon">ℹ️</span>
        <p>Need a correction? In a production service this would open a separate, citizen-controlled request. This demo continues with the sample record.</p>
      </div>
      <div className="form-actions">
        <Button onClick={handleContinue} data-guide-target="renew.detailsNext">Details are correct <ArrowRight size={19} /></Button>
      </div>
    </>
  );
}
