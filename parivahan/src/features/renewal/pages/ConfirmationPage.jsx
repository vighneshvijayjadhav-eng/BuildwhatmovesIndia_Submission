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
      <div className="premium-receipt">
        <div className="premium-receipt-header">
          <div>
            <h3>Application Receipt</h3>
            <p>Ref: {app.id}</p>
          </div>
          <div className="barcode-mock">
            {[2,4,1,3,2,1,5,2,1,4,2,3].map((w, i) => <span key={i} style={{ width: `${w}px` }}></span>)}
          </div>
        </div>
        <div className="premium-receipt-body">
          <div className="receipt-field full-width">
            <label>Service Type</label>
            <span>Driving licence renewal</span>
          </div>
          <div className="receipt-field">
            <label>Applicant Name</label>
            <span>{app.name || 'Demo User'}</span>
          </div>
          <div className="receipt-field">
            <label>Licence Number</label>
            <span>{app.licenceNumber || 'Not Provided'}</span>
          </div>
          <div className="receipt-field full-width">
            <label>Payment Status</label>
            <span>{app.refundStatus === 'initiated' ? 'Paid (Refund review started)' : 'Success (Mock payment)'}</span>
          </div>
        </div>
        <div className="premium-receipt-footer">
          <strong><CheckCircle size={20} weight="fill" /> Mock Transaction Complete</strong>
          <span style={{ color: 'var(--muted)', fontSize: '13px', fontWeight: 600 }}>{submittedDate}</span>
        </div>
      </div>
      <div className="form-actions" style={{ justifyContent: 'center', gap: '16px' }}>
        <Button onClick={() => navigate('/')} data-guide-target="renew.confirmationNext">
          Return to Home <ArrowRight size={19} />
        </Button>
        <Button variant="secondary" onClick={() => window.print()}>
          Print mock receipt
        </Button>
      </div>
      <div style={{ textAlign: 'center', marginTop: '10px' }}>
        <button className="text-link" onClick={() => navigate('/status')} style={{ color: 'var(--primary)', fontWeight: '600' }}>Optional: Track Application Status</button>
      </div>
    </div>
  );
}
