import { useState } from 'react';
import Button from '../../../components/ui/Button.jsx';
import { ArrowRight, ArrowLeft } from '@phosphor-icons/react';

export default function Step2Address({ data, update, next, prev }) {
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    update({ [e.target.name]: value });
    setError('');
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (e.target.checkValidity()) {
      setError('');
      next();
    } else {
      setError('Please fill all required fields correctly before proceeding.');
    }
  };

  return (
    <form onSubmit={handleNext} className="form-section">
      <h3>2. Address Details</h3>
      
      <div className="form-row">
        {/* Permanent Address */}
        <div style={{ paddingRight: '20px', borderRight: '1px solid #d9dee8' }}>
          <h4 style={{ marginBottom: '16px', color: 'var(--navy)' }}>Permanent Address</h4>
          <div className="field" style={{ marginBottom: '16px' }}>
            <label>Street Address *</label>
            <input type="text" name="permAddress" value={data.permAddress} onChange={handleChange} required data-guide-target="ll.permAddress" />
          </div>
          <div className="form-row">
            <div className="field">
              <label>City/District *</label>
              <input type="text" name="permCity" value={data.permCity} onChange={handleChange} required data-guide-target="ll.permCity" pattern="[A-Za-z\s]+" title="Only letters and spaces allowed" minLength="2" />
            </div>
            <div className="field">
              <label>Pincode *</label>
              <input type="text" name="permPin" value={data.permPin} onChange={handleChange} required data-guide-target="ll.permPin" pattern="[0-9]{6}" title="Pincode must be exactly 6 digits" maxLength="6" />
            </div>
          </div>
        </div>

        {/* Present Address */}
        <div data-guide-target="ll.presentAddressSection" style={{ padding: '8px', borderRadius: '8px', background: 'transparent' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h4 style={{ margin: 0, color: 'var(--navy)' }}>Present Address</h4>
            <label style={{ fontSize: '13px', display: 'flex', gap: '6px', alignItems: 'center', cursor: 'pointer' }}>
              <input type="checkbox" name="sameAsPerm" checked={data.sameAsPerm} onChange={handleChange} />
              Same as Permanent
            </label>
          </div>
          <div className="field" style={{ marginBottom: '16px' }}>
            <label>Street Address *</label>
            <input type="text" name="presAddress" value={data.sameAsPerm ? data.permAddress : data.presAddress} onChange={handleChange} required disabled={data.sameAsPerm} />
          </div>
          <div className="form-row">
            <div className="field">
              <label>City/District *</label>
              <input type="text" name="presCity" value={data.sameAsPerm ? data.permCity : data.presCity} onChange={handleChange} required disabled={data.sameAsPerm} pattern="[A-Za-z\s]+" title="Only letters and spaces allowed" minLength="2" />
            </div>
            <div className="field">
              <label>Pincode *</label>
              <input type="text" name="presPin" value={data.sameAsPerm ? data.permPin : data.presPin} onChange={handleChange} required disabled={data.sameAsPerm} pattern="[0-9]{6}" title="Pincode must be exactly 6 digits" maxLength="6" />
            </div>
          </div>
        </div>
      </div>

      <div className="form-actions" style={{ justifyContent: 'space-between', marginTop: '24px', flexWrap: 'wrap' }}>
        {error && <p className="form-error" style={{ width: '100%', marginBottom: '10px' }}>{error}</p>}
        <Button type="button" variant="secondary" onClick={prev}><ArrowLeft size={18} /> Previous</Button>
        <Button type="submit" data-guide-target="ll.next2">Next: Medical & Vehicles <ArrowRight size={18} /></Button>
      </div>
    </form>
  );
}
