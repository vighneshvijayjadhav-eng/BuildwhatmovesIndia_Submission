import { ArrowLeft, CreditCard, ShieldCheck } from '@phosphor-icons/react';
import Button from '../../../components/ui/Button.jsx';

export default function Step5Payment({ next, prev }) {
  const fee = {
    licenceFee: 150,
    testFee: 50,
    total: 200
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); next(); }} className="form-section">
      <h3>5. Review & Payment</h3>
      <p className="form-note">Please review the mock fee breakdown before completing your application.</p>

      <div className="fee-panel" data-guide-target="ll.paymentReview">
        <div><span>Learner's Licence Fee</span><strong>₹{fee.licenceFee}</strong></div>
        <div><span>Driving Test Fee</span><strong>₹{fee.testFee}</strong></div>
        <div className="fee-total"><span>Total Amount</span><strong>₹{fee.total}</strong></div>
      </div>

      <fieldset className="payment-options" style={{ marginTop: '24px', marginBottom: '16px' }}>
        <legend style={{ fontSize: '14px', fontWeight: 600, color: 'var(--primary)', marginBottom: '12px' }}>Payment Method</legend>
        <div style={{ display: 'flex', gap: '16px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}><input type="radio" name="payment" defaultChecked /> UPI</label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}><input type="radio" name="payment" /> Debit Card</label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}><input type="radio" name="payment" /> Net Banking</label>
        </div>
      </fieldset>

      <div className="mock-payment-note" style={{ display: 'flex', gap: '12px', padding: '16px', backgroundColor: 'var(--info-bg)', borderRadius: '8px', color: 'var(--navy)', marginBottom: '32px' }}>
        <ShieldCheck size={24} weight="duotone" />
        <p style={{ margin: 0, fontSize: '13px' }}>This is a mock payment screen. No real money or card details are required for this demo.</p>
      </div>

      <div className="form-actions" style={{ justifyContent: 'space-between' }}>
        <Button type="button" variant="secondary" onClick={prev}><ArrowLeft size={18} /> Previous</Button>
        <Button type="submit" data-guide-target="ll.paymentNext"><CreditCard size={19} /> Pay ₹{fee.total}</Button>
      </div>
    </form>
  );
}
