import { useState } from 'react';
import { ArrowRight, MapPin } from '@phosphor-icons/react';
import { useGuidedMode } from '../guided-mode/GuidedModeProvider.jsx';

export default function StateSelection({ onSelect }) {
  const [selectedState, setSelectedState] = useState('');
  const { startTask, active } = useGuidedMode();

  const states = [
    'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 
    'Bihar', 'Chandigarh', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 
    'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 
    'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 
    'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedState) {
      onSelect(selectedState);
    }
  };

  return (
    <section className="state-selection-hero">
      <div className="shell state-selection-grid">
        <div className="state-copy">
          <h1>Welcome to Pariwahan Saathi</h1>
          <p>Please select your State from below to proceed with the services.</p>
          <form className="state-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="state-select"><MapPin size={18} /> Select State Name</label>
              <select 
                id="state-select" 
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                required
              >
                <option value="" disabled>-- Select State --</option>
                {states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button type="submit" id="state-proceed-btn" className="button" disabled={!selectedState}>
              Proceed <ArrowRight size={18} />
            </button>
          </form>
        </div>
        <div className="state-visual">
          <img src="/hero-indian-road.jpg" alt="Indian road scene" className="hero-photo" />
        </div>
      </div>
    </section>
  );
}
