import { CheckCircle, ArrowRight } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import { useApplication } from '../../../app/providers/ApplicationProvider.jsx';

export default function ConfirmationPage() {
  const { app } = useApplication();
  const navigate = useNavigate();

  const submittedDate = app.updatedAt
    ? new Date(app.updatedAt).toLocaleString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    : '26 August 2026, 10:45 AM';

  return (
    <div className="confirmation" data-guide-target="renew.confirmation">
      <CheckCircle size={54} weight="fill" />
      <p className="eyebrow">Mock application submitted</p>
      <h1>Your renewal request is in progress.</h1>
      <p>Your reference number is <strong>{app.id}</strong>. This is a fictional record created only for this concept project.</p>
      <div className="receipt">
        <div><span>Service</span><strong>Driving licence renewal</strong></div>
        <div><span>Submitted</span><strong>{submittedDate}</strong></div>
        <div>
          <span>Payment</span>
          <strong>{app.refundStatus === 'initiated' ? 'Paid, refund review started' : 'Mock payment complete'}</strong>
        </div>
      </div>
      <div className="form-actions">
        <Button onClick={() => navigate('/status')}>
          Track application <ArrowRight size={19} />
        </Button>
        <Button variant="secondary" onClick={() => window.print()}>
          Print mock receipt
        </Button>
      </div>
    </div>
  );
}
