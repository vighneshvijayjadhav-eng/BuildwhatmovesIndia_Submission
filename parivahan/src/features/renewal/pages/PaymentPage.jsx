import { useState } from 'react';
import { ArrowRight, CreditCard, ShieldCheck, WarningCircle } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import FormHeading from '../../../components/forms/FormHeading.jsx';
import { useApplication } from '../../../app/providers/ApplicationProvider.jsx';
import { calculateFee } from '../../../services/mock/paymentService.js';

export default function PaymentPage() {
  const { app, processPayment, completeApplication } = useApplication();
  const navigate = useNavigate();
  const [recovering, setRecovering] = useState(false);
  const fee = calculateFee();

  const pay = () => {
    processPayment('paid', 'not-needed');
    completeApplication();
    navigate('/renew/confirmation');
  };

  const duplicate = () => {
    setRecovering(true);
    processPayment('duplicate', 'under-review');
  };

  const resolveDuplicate = () => {
    processPayment('paid', 'initiated');
    completeApplication();
    navigate('/renew/confirmation');
  };

  if (recovering) {
    return (
      <>
        <FormHeading
          title="Payment needs a quick check"
          text="We found a possible duplicate mock payment. No money has moved."
        />
        <div className="recovery-panel">
          <WarningCircle size={34} weight="duotone" />
          <div>
            <h3>Possible duplicate payment</h3>
            <p>Reference PARIWAHAN-PAY-1928 is already associated with this application. We have placed the duplicate amount in mock refund review.</p>
            <dl>
              <div><dt>Refund status</dt><dd>Under review</dd></div>
              <div><dt>Expected mock update</dt><dd>Within 3-5 working days</dd></div>
            </dl>
          </div>
        </div>
        <div className="form-actions">
          <Button variant="secondary" onClick={resolveDuplicate}>
            Continue safely <ArrowRight size={19} />
          </Button>
          <Button onClick={() => { completeApplication(); navigate('/renew/confirmation'); }}>
            View confirmation
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <FormHeading
        title="Review fee and payment"
        text="Check this mock fee breakdown before you continue."
      />
      <div className="fee-panel" data-guide-target="renew.paymentReview">
        <div><span>Licence renewal fee</span><strong>Rs.{fee.licenceRenewalFee}</strong></div>
        <div><span>Smart card charge</span><strong>Rs.{fee.smartCardCharge}</strong></div>
        <div className="fee-total"><span>Total mock fee</span><strong>Rs.{fee.total}</strong></div>
      </div>
      <fieldset className="payment-options">
        <legend>Payment method</legend>
        <label><input type="radio" name="payment" defaultChecked />UPI</label>
        <label><input type="radio" name="payment" />Debit card</label>
        <label><input type="radio" name="payment" />Net banking</label>
      </fieldset>
      <div className="mock-payment-note">
        <ShieldCheck size={20} />
        <p>This is a mock payment screen. No card, UPI, or bank information is collected.</p>
      </div>
      <div className="form-actions">
        <Button onClick={pay} data-guide-target="renew.paymentNext"><CreditCard size={19} />Pay Rs.{fee.total}</Button>
        <Button variant="quiet" onClick={duplicate}>Test duplicate-payment recovery</Button>
      </div>
    </>
  );
}
