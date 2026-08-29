import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageIntro from '../../components/layout/PageIntro.jsx';
import Button from '../../components/ui/Button.jsx';
import { ArrowRight, Info, CheckCircle } from '@phosphor-icons/react';
import { useGuidedMode } from '../guided-mode/GuidedModeProvider.jsx';

export default function ApplyLearnerLicence() {
  const navigate = useNavigate();
  const { startGuide } = useGuidedMode();
  
  // Real functional state for the form
  const [formData, setFormData] = useState({
    state: 'Maharashtra',
    rto: '',
    firstName: '',
    middleName: '',
    lastName: '',
    gender: '',
    dob: '',
    mobile: '',
    vehicleClasses: []
  });

  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        vehicleClasses: checked 
          ? [...prev.vehicleClasses, value] 
          : prev.vehicleClasses.filter(v => v !== value)
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (e.target.checkValidity()) {
      if (formData.vehicleClasses.length === 0) {
        setError('Please select at least one class of vehicle.');
        return;
      }
      setError('');
      setSubmitted(true);
    } else {
      setError('Please fill all required fields correctly.');
    }
  };

  if (submitted) {
    return (
      <div className="shell confirmation-view">
        <CheckCircle size={64} color="#169B62" weight="fill" />
        <h2>Application Submitted Successfully</h2>
        <p>Your application for a Learner's Licence has been recorded.</p>
        <div className="receipt-mock">
          <p><strong>Applicant Name:</strong> {formData.firstName} {formData.lastName}</p>
          <p><strong>RTO Office:</strong> {formData.rto}</p>
          <p><strong>Classes Applied:</strong> {formData.vehicleClasses.join(', ')}</p>
        </div>
        <Button onClick={() => navigate('/')}>Return Home</Button>
      </div>
    );
  }

  return (
    <div className="shell form-page-layout">
      <div className="form-header-bar">
        <h2>Application for Learner's Licence (LL)</h2>
        <Button variant="secondary" onClick={() => startGuide('applyLL')}>Start Guided Demo</Button>
      </div>

      <form className="modern-form" onSubmit={handleSubmit}>
        <section className="form-section">
          <h3>1. Office Jurisdiction</h3>
          <div className="form-row">
            <div className="field">
              <label htmlFor="state">State</label>
              <select id="state" name="state" value={formData.state} onChange={handleChange} required data-guide-target="ll.state">
                <option value="Maharashtra">Maharashtra</option>
                <option value="Delhi">Delhi</option>
                <option value="Karnataka">Karnataka</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="rto">RTO Office *</label>
              <select id="rto" name="rto" value={formData.rto} onChange={handleChange} required data-guide-target="ll.rto">
                <option value="">-- Select RTO --</option>
                <option value="MH-01 Mumbai">MH-01 Mumbai</option>
                <option value="MH-12 Pune">MH-12 Pune</option>
                <option value="MH-14 Pimpri Chinchwad">MH-14 Pimpri Chinchwad</option>
              </select>
            </div>
          </div>
        </section>

        <section className="form-section">
          <h3>2. Personal Details</h3>
          <p className="form-note"><Info size={16} /> Names will be printed exactly as entered on the driving licence.</p>
          
          <div className="form-row triple">
            <div className="field">
              <label htmlFor="firstName">First Name *</label>
              <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required data-guide-target="ll.firstName" placeholder="First Name" />
            </div>
            <div className="field">
              <label htmlFor="middleName">Middle Name</label>
              <input type="text" id="middleName" name="middleName" value={formData.middleName} onChange={handleChange} data-guide-target="ll.middleName" placeholder="Middle Name" />
            </div>
            <div className="field">
              <label htmlFor="lastName">Last Name *</label>
              <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required data-guide-target="ll.lastName" placeholder="Last Name" />
            </div>
          </div>

          <div className="form-row triple">
            <div className="field">
              <label>Gender *</label>
              <div className="radio-group" data-guide-target="ll.gender">
                <label><input type="radio" name="gender" value="Male" onChange={handleChange} required /> Male</label>
                <label><input type="radio" name="gender" value="Female" onChange={handleChange} required /> Female</label>
                <label><input type="radio" name="gender" value="Transgender" onChange={handleChange} required /> Transgender</label>
              </div>
            </div>
            <div className="field">
              <label htmlFor="dob">Date of Birth *</label>
              <input type="date" id="dob" name="dob" value={formData.dob} onChange={handleChange} required data-guide-target="ll.dob" />
            </div>
            <div className="field">
              <label htmlFor="mobile">Mobile Number *</label>
              <div className="input-with-prefix">
                <span className="prefix">+91</span>
                <input type="tel" id="mobile" name="mobile" value={formData.mobile} onChange={handleChange} required pattern="[0-9]{10}" data-guide-target="ll.mobile" placeholder="10-digit number" />
              </div>
            </div>
          </div>
        </section>

        <section className="form-section">
          <h3>3. Select Class of Vehicles</h3>
          <p className="form-note">Select all classes of vehicles you wish to apply for.</p>
          
          <div className="checkbox-group vehicle-classes" data-guide-target="ll.vehicleClass">
            <label className="vehicle-card">
              <input type="checkbox" name="vehicleClasses" value="MC50CC" onChange={handleChange} />
              <div className="vc-content">
                <strong>MC50CC</strong>
                <span>Motor Cycle Less Than 50CC</span>
              </div>
            </label>
            <label className="vehicle-card">
              <input type="checkbox" name="vehicleClasses" value="MCWOG" onChange={handleChange} />
              <div className="vc-content">
                <strong>MCWOG</strong>
                <span>Motor Cycle Without Gear (Non Transport)</span>
              </div>
            </label>
            <label className="vehicle-card">
              <input type="checkbox" name="vehicleClasses" value="LMV" onChange={handleChange} />
              <div className="vc-content">
                <strong>LMV</strong>
                <span>Light Motor Vehicle</span>
              </div>
            </label>
          </div>
        </section>

        <div className="form-actions" style={{ flexWrap: 'wrap' }}>
          {error && <p className="form-error" style={{ width: '100%', marginBottom: '10px' }}>{error}</p>}
          <Button type="button" variant="secondary" onClick={() => navigate('/')}>Cancel</Button>
          <Button type="submit">Submit Application <ArrowRight size={18} /></Button>
        </div>
      </form>
    </div>
  );
}
