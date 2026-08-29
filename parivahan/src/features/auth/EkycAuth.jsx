import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Fingerprint, CheckCircle, ArrowRight, ShieldCheck, Phone } from '@phosphor-icons/react';
import Button from '../../components/ui/Button.jsx';
import { useGuidedMode } from '../guided-mode/GuidedModeProvider.jsx';
import authGraphic from '../../assets/images/auth-graphic.jpg';
import mockAadhaar from '../../assets/images/mock-aadhaar.jpg';

export default function EkycAuth() {
  const [step, setStep] = useState(1);
  const [aadhaar, setAadhaar] = useState('');
  const [otp, setOtp] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { startTask } = useGuidedMode();

  const [error, setError] = useState('');

  const service = searchParams.get('service') || 'll'; // default to ll
  const targetRoute = service === 'renew' ? '/renew' : `/services/${service}`;

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (aadhaar.length === 12) {
      setError('');
      setStep(2);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    } else {
      setError('Please enter a valid 12-digit Aadhaar number.');
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    if (otp.length === 6) {
      setError('');
      // Simulate verification delay
      setTimeout(() => {
        navigate(targetRoute);
      }, 500);
    } else {
      setError('Please enter a valid 6-digit OTP.');
    }
  };

  return (
    <div className="shell" style={{ maxWidth: '1000px', padding: '60px 20px', minHeight: '60vh', display: 'flex', gap: '48px', alignItems: 'center' }}>
      <div style={{ flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF5F0', borderRadius: '16px' }}>
        <img src={authGraphic} alt="Authentication Security" style={{ maxWidth: '80%', maxHeight: '400px', objectFit: 'contain' }} />
      </div>

      <div style={{ flex: 1, maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Fingerprint size={56} color="var(--primary)" weight="duotone" style={{ marginBottom: '16px' }} />
          <h2 data-guide-target="auth.title">Aadhaar Authentication (eKYC)</h2>
          <p style={{ color: 'var(--muted)' }}>Verify your identity to proceed with the application. This is a mock verification.</p>
          <div style={{ marginTop: '16px' }}>
            <Button variant="secondary" onClick={() => startTask('applyLL')}>Start Guided Demo</Button>
          </div>
        </div>

      <div style={{ backgroundColor: 'var(--surface)', padding: '32px', borderRadius: '12px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)' }}>
        {step === 1 && (
          <form onSubmit={handleSendOtp}>
            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label htmlFor="aadhaar" style={{ display: 'flex', justifyContent: 'space-between' }}>
                Aadhaar Number 
                <span style={{ color: 'var(--primary)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldCheck size={16} /> Secure
                </span>
              </label>
              <input 
                type="text" 
                id="aadhaar" 
                maxLength="12"
                placeholder="Enter 12 digit Aadhaar" 
                value={aadhaar} 
                onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                data-guide-target="auth.aadhaar"
                style={{ fontSize: '18px', letterSpacing: '2px' }}
              />
              <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '8px' }}>
                Your Aadhaar is used only for fetching demographic details.
              </p>
            </div>
            
            {error && <p className="form-error">{error}</p>}
            
            {aadhaar.length === 12 && (
              <div style={{ marginBottom: '24px', textAlign: 'center' }}>
                <p style={{ fontSize: '14px', color: 'var(--primary)', marginBottom: '12px', fontWeight: '600' }}>Fetching Details from UIDAI...</p>
                <img src={mockAadhaar} alt="Aadhaar Preview" style={{ width: '100%', maxWidth: '300px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              </div>
            )}
            
            <Button type="submit" data-guide-target="auth.sendOtp" style={{ width: '100%', justifyContent: 'center' }}>
              Generate OTP <ArrowRight size={18} />
            </Button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerify}>
            <div style={{ padding: '16px', backgroundColor: 'var(--info-bg)', borderRadius: '8px', marginBottom: '24px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <Phone size={24} color="var(--primary)" />
              <div>
                <strong style={{ display: 'block', fontSize: '14px', marginBottom: '4px', color: 'var(--text-main)' }}>OTP Sent Successfully</strong>
                <span style={{ fontSize: '13px', color: 'var(--muted)' }}>An OTP has been sent to your Aadhaar linked mobile number ending with ******6789.</span>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label htmlFor="otp">Enter 6-digit OTP</label>
              <input 
                type="text" 
                id="otp" 
                maxLength="6"
                placeholder="••••••" 
                value={otp} 
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                data-guide-target="auth.otp"
                style={{ fontSize: '24px', letterSpacing: '8px', textAlign: 'center' }}
              />
            </div>
            
            {error && <p className="form-error">{error}</p>}
            
            <Button type="submit" data-guide-target="auth.verify" style={{ width: '100%', justifyContent: 'center' }}>
              <CheckCircle size={18} /> Verify & Proceed
            </Button>
          </form>
        )}
      </div>
    </div>

      {showToast && (
        <div style={{ position: 'fixed', top: '24px', right: '24px', backgroundColor: '#333', color: 'white', padding: '16px 20px', borderRadius: '8px', boxShadow: '0 8px 24px rgba(0,0,0,0.2)', zIndex: 9999, display: 'flex', alignItems: 'flex-start', gap: '12px', maxWidth: '320px', animation: 'slideIn 0.3s ease-out' }}>
           <div style={{ backgroundColor: '#10a37f', borderRadius: '50%', padding: '4px' }}>
              <ShieldCheck size={20} weight="bold" />
           </div>
           <div>
             <div style={{ fontWeight: 'bold', marginBottom: '4px', fontSize: '14px' }}>Message from VAHAN</div>
             <div style={{ fontSize: '13px', opacity: 0.9 }}>Your OTP for Aadhaar Authentication is <strong style={{ letterSpacing: '1px' }}>491024</strong>. Do not share this with anyone.</div>
           </div>
        </div>
      )}
    </div>
  );
}
