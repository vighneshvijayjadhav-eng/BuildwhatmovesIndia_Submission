import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import { useGuidedMode } from '../../guided-mode/GuidedModeProvider.jsx';
import Step1Demographics from './Step1Demographics.jsx';
import Step2Address from './Step2Address.jsx';
import Step3Medical from './Step3Medical.jsx';
import Step4Documents from './Step4Documents.jsx';
import Step5Payment from './Step5Payment.jsx';
import { CheckCircle } from '@phosphor-icons/react';

export default function LLWizard() {
  const navigate = useNavigate();
  const { startTask } = useGuidedMode();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    state: 'Maharashtra',
    rto: '',
    aadhaar: '',
    firstName: '',
    lastName: '',
    gender: '',
    dob: '',
    bloodGroup: '',
    qualification: '',
    mobile: '',
    permAddress: '',
    permCity: '',
    permPin: '',
    sameAsPerm: false,
    presAddress: '',
    presCity: '',
    presPin: '',
    vehicleClasses: [],
    selfDeclaration: false,
    documents: {}
  });

  const updateData = (updates) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  if (currentStep === 6) {
    return (
      <div className="shell confirmation-view">
        <CheckCircle size={64} color="#169B62" weight="fill" />
        <h2>Application Submitted Successfully</h2>
        <p>Your Learner's Licence application has been successfully recorded in the system.</p>
        
        <div className="premium-receipt">
          <div className="premium-receipt-header">
            <div>
              <h3>Application Receipt</h3>
              <p>Ref: LL-{Math.floor(Math.random() * 9000000) + 1000000}-26</p>
            </div>
            <div className="barcode-mock">
              {[2,4,1,3,2,1,5,2,1,4,2,3].map((w, i) => <span key={i} style={{ width: `${w}px` }}></span>)}
            </div>
          </div>
          <div className="premium-receipt-body">
            <div className="receipt-field">
              <label>Applicant Name</label>
              <span>{formData.firstName || 'Demo'} {formData.lastName || 'User'}</span>
            </div>
            <div className="receipt-field">
              <label>Date of Birth</label>
              <span>{formData.dob || '01-01-2000'}</span>
            </div>
            <div className="receipt-field">
              <label>Aadhaar Number</label>
              <span>{formData.aadhaar ? `XXXX-XXXX-${formData.aadhaar.slice(-4)}` : 'Not Provided'}</span>
            </div>
            <div className="receipt-field">
              <label>Mobile Number</label>
              <span>{formData.mobile || '+91 9876543210'}</span>
            </div>
            <div className="receipt-field full-width">
              <label>RTO Office</label>
              <span>{formData.rto || 'MH-01 Mumbai (Tardeo)'}</span>
            </div>
            <div className="receipt-field full-width">
              <label>Vehicle Classes Applied</label>
              <span>{formData.vehicleClasses?.length ? formData.vehicleClasses.join(', ') : 'Motorcycle with Gear (MCWG)'}</span>
            </div>
            <div className="receipt-field full-width">
              <label>Present Address</label>
              <span>{formData.presAddress || '123 Demo Street'}, {formData.presCity || 'Mumbai'} - {formData.presPin || '400001'}</span>
            </div>
          </div>
          <div className="premium-receipt-footer">
            <strong><CheckCircle size={20} weight="fill" /> Fee Paid: ₹200.00</strong>
            <span style={{ color: 'var(--muted)', fontSize: '13px', fontWeight: 600 }}>{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
          <Button onClick={() => navigate('/')}>Return to Home</Button>
          <Button variant="secondary" onClick={() => window.print()}>Print Receipt</Button>
        </div>
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button className="text-link" onClick={() => navigate('/status')} style={{ color: 'var(--primary)', fontWeight: '600' }}>Optional: Track Application Status</button>
        </div>
      </div>
    );
  }

  const steps = ['Demographics', 'Address', 'Medical & Vehicles', 'Documents', 'Payment'];

  return (
    <div className="shell form-page-layout">
      <div className="form-header-bar">
        <div>
          <h2 data-guide-target="ll.title">Application for Learner's Licence</h2>
          <p className="eyebrow" style={{ marginTop: '8px', marginBottom: 0 }}>Step {currentStep} of 5: {steps[currentStep - 1]}</p>
        </div>
        <Button variant="secondary" onClick={() => {
          navigate('/auth/ekyc?service=ll');
        }}>Start Guided Demo</Button>
      </div>
      
      <div className="journey-progress" style={{ gridTemplateColumns: 'repeat(5, 1fr)', marginBottom: '40px' }}>
        {steps.map((label, idx) => {
          const stepNum = idx + 1;
          let className = '';
          if (stepNum < currentStep) className = 'complete';
          else if (stepNum === currentStep) className = 'current';
          return (
            <div 
              key={label} 
              className={className} 
              onClick={() => setCurrentStep(stepNum)}
              style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
              title={`Go to ${label}`}
            >
              <span>{className === 'complete' ? '✓' : stepNum}</span>
              <p>{label}</p>
            </div>
          );
        })}
      </div>

      <div className="modern-form">
        {currentStep === 1 && <Step1Demographics data={formData} update={updateData} next={nextStep} />}
        {currentStep === 2 && <Step2Address data={formData} update={updateData} next={nextStep} prev={prevStep} />}
        {currentStep === 3 && <Step3Medical data={formData} update={updateData} next={nextStep} prev={prevStep} />}
        {currentStep === 4 && <Step4Documents data={formData} update={updateData} next={nextStep} prev={prevStep} />}
        {currentStep === 5 && <Step5Payment next={nextStep} prev={prevStep} />}
      </div>
    </div>
  );
}
