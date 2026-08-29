import { useState } from 'react';
import Button from '../../../components/ui/Button.jsx';
import { ArrowRight } from '@phosphor-icons/react';

export default function Step1Demographics({ data, update, next }) {
  const [error, setError] = useState('');

  const handleChange = (e) => {
    update({ [e.target.name]: e.target.value });
    setError(''); // Clear error on change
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
      <h3>1. Authentication & Demographics</h3>
      
      <div className="form-row">
        <div className="field">
          <label>State</label>
          <select name="state" value={data.state} onChange={handleChange} required data-guide-target="ll.state">
            <option value="Maharashtra">Maharashtra</option>
            <option value="Delhi">Delhi</option>
            <option value="Karnataka">Karnataka</option>
          </select>
        </div>
        <div className="field">
          <label>RTO Office *</label>
          <select name="rto" value={data.rto} onChange={handleChange} required data-guide-target="ll.rto">
            <option value="">-- Select RTO --</option>
            <option value="MH-01 Mumbai">MH-01 Mumbai</option>
            <option value="MH-12 Pune">MH-12 Pune</option>
            <option value="MH-14 Pimpri Chinchwad">MH-14 Pimpri Chinchwad</option>
          </select>
        </div>
      </div>

      <div className="form-row triple" style={{ marginTop: '24px' }}>
        <div className="field">
          <label>First Name *</label>
          <input type="text" name="firstName" value={data.firstName} onChange={handleChange} required data-guide-target="ll.firstName" pattern="[A-Za-z\s]+" title="Only letters and spaces allowed" minLength="2" />
        </div>
        <div className="field">
          <label>Last Name *</label>
          <input type="text" name="lastName" value={data.lastName} onChange={handleChange} required data-guide-target="ll.lastName" pattern="[A-Za-z\s]+" title="Only letters and spaces allowed" minLength="2" />
        </div>
        <div className="field">
          <label>Date of Birth *</label>
          <input type="date" name="dob" value={data.dob} onChange={handleChange} required data-guide-target="ll.dob" max="2008-12-31" title="You must be at least 18 years old" />
        </div>
      </div>

      <div className="form-row triple" style={{ marginTop: '24px' }}>
        <div className="field">
          <label>Father's Name *</label>
          <input type="text" name="fatherName" value={data.fatherName || ''} onChange={handleChange} required data-guide-target="ll.fatherName" pattern="[A-Za-z\s]+" title="Only letters and spaces allowed" minLength="2" />
        </div>
        <div className="field">
          <label>Mother's Name</label>
          <input type="text" name="motherName" value={data.motherName || ''} onChange={handleChange} data-guide-target="ll.motherName" pattern="[A-Za-z\s]+" title="Only letters and spaces allowed" />
        </div>
        <div className="field">
          <label>Identification Mark</label>
          <input type="text" name="identMark" value={data.identMark || ''} onChange={handleChange} placeholder="e.g. Mole on right cheek" data-guide-target="ll.identMark" maxLength="100" />
        </div>
      </div>

      <div className="form-row triple" style={{ marginTop: '24px' }}>
        <div className="field">
          <label>Gender *</label>
          <div className="radio-group" data-guide-target="ll.gender">
            <label><input type="radio" name="gender" value="Male" onChange={handleChange} required /> Male</label>
            <label><input type="radio" name="gender" value="Female" onChange={handleChange} required /> Female</label>
          </div>
        </div>
        <div className="field">
          <label>Blood Group *</label>
          <select name="bloodGroup" value={data.bloodGroup} onChange={handleChange} required data-guide-target="ll.bloodGroup">
            <option value="">Select</option>
            <option value="A+">A+</option>
            <option value="O+">O+</option>
            <option value="B+">B+</option>
            <option value="AB+">AB+</option>
          </select>
        </div>
        <div className="field">
          <label>Qualification *</label>
          <select name="qualification" value={data.qualification} onChange={handleChange} required data-guide-target="ll.qualification">
            <option value="">Select</option>
            <option value="10th">10th Pass</option>
            <option value="12th">12th Pass</option>
            <option value="Graduate">Graduate</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        {error && <p className="form-error" style={{ width: '100%', marginBottom: '10px' }}>{error}</p>}
        <Button type="submit" data-guide-target="ll.next1">Next: Address <ArrowRight size={18} /></Button>
      </div>
    </form>
  );
}
