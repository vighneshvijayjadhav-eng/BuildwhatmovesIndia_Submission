import Button from '../../../components/ui/Button.jsx';
import { ArrowRight, ArrowLeft } from '@phosphor-icons/react';

export default function Step3Medical({ data, update, next, prev }) {
  const handleChange = (e) => {
    if (e.target.type === 'checkbox' && e.target.name === 'vehicleClasses') {
      const val = e.target.value;
      const checked = e.target.checked;
      const newClasses = checked 
        ? [...data.vehicleClasses, val]
        : data.vehicleClasses.filter(v => v !== val);
      update({ vehicleClasses: newClasses });
    } else if (e.target.name === 'selfDeclaration') {
      update({ selfDeclaration: e.target.checked });
    }
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); next(); }} className="form-section">
      <h3>3. Select Class of Vehicles & Medical</h3>
      
      <div style={{ marginBottom: '32px' }}>
        <h4 style={{ marginBottom: '12px', color: 'var(--navy)' }}>Class of Vehicles *</h4>
        <div className="checkbox-group vehicle-classes" data-guide-target="ll.vehicleClass">
          <label className="vehicle-card">
            <input type="checkbox" name="vehicleClasses" value="MC50CC" onChange={handleChange} checked={data.vehicleClasses.includes('MC50CC')} />
            <div className="vc-content">
              <strong>MC50CC</strong>
              <span>Motor Cycle Less Than 50CC</span>
            </div>
          </label>
          <label className="vehicle-card">
            <input type="checkbox" name="vehicleClasses" value="MCWOG" onChange={handleChange} checked={data.vehicleClasses.includes('MCWOG')} />
            <div className="vc-content">
              <strong>MCWOG</strong>
              <span>Motor Cycle Without Gear</span>
            </div>
          </label>
          <label className="vehicle-card">
            <input type="checkbox" name="vehicleClasses" value="LMV" onChange={handleChange} checked={data.vehicleClasses.includes('LMV')} />
            <div className="vc-content">
              <strong>LMV</strong>
              <span>Light Motor Vehicle</span>
            </div>
          </label>
        </div>
      </div>

      <div>
        <h4 style={{ marginBottom: '12px', color: 'var(--navy)' }}>Form-1 Self Declaration</h4>
        <div style={{ padding: '20px', background: 'var(--info-bg)', border: '1px solid var(--border)', borderRadius: '8px' }}>
          <p style={{ fontSize: '14px', marginBottom: '16px' }}>I hereby declare that I am physically fit to hold a driving licence and I do not suffer from any of the diseases specified under the Motor Vehicles Act.</p>
          <label style={{ display: 'flex', gap: '8px', alignItems: 'center', fontWeight: 'bold' }} data-guide-target="ll.declaration">
            <input type="checkbox" name="selfDeclaration" checked={data.selfDeclaration} onChange={handleChange} required />
            I agree to the Form-1 Medical Declaration
          </label>
        </div>
      </div>

      <div className="form-actions" style={{ justifyContent: 'space-between', marginTop: '24px' }}>
        <Button type="button" variant="secondary" onClick={prev}><ArrowLeft size={18} /> Previous</Button>
        <Button type="submit" data-guide-target="ll.next3">Next: Upload Documents <ArrowRight size={18} /></Button>
      </div>
    </form>
  );
}
