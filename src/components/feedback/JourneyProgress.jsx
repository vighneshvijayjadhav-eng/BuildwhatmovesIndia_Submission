import { Check } from '@phosphor-icons/react';
import { RENEWAL_STEPS } from '../../data/workflows/renewLicence.js';

export default function JourneyProgress({ step }) {
  const active = RENEWAL_STEPS.findIndex(([key]) => key === step);
  return (
    <div className="journey-progress" aria-label="Renewal progress">
      {RENEWAL_STEPS.map(([key, label], index) => (
        <div
          key={key}
          className={index < active ? 'complete' : index === active ? 'current' : ''}
        >
          <span>{index < active ? <Check size={15} /> : index + 1}</span>
          <p>{label}</p>
        </div>
      ))}
    </div>
  );
}
