import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Info } from '@phosphor-icons/react';
import PageIntro from '../../components/layout/PageIntro.jsx';
import Button from '../../components/ui/Button.jsx';
import { useApplication } from '../../app/providers/ApplicationProvider.jsx';

export default function ApplicationStatus() {
  const { app } = useApplication();
  const navigate = useNavigate();
  const submitted = app.step === 'confirmation';

  const timelineItems = [
    ['Request received', submitted],
    ['Record review', submitted],
    ['Document check', submitted],
    ['Issue renewed licence', false],
  ];

  return (
    <PageIntro title="Track your application" text="Check the progress of your connected mock renewal request.">
      <div className="status-card">
        <div className="status-top">
          <div>
            <p className="eyebrow">Application {app.id}</p>
            <h2>Driving licence renewal</h2>
          </div>
          <span className={submitted ? 'status-chip submitted' : 'status-chip'}>
            {submitted ? 'Submitted' : 'Draft in progress'}
          </span>
        </div>
        <div className="timeline">
          {timelineItems.map(([label, done], index) => (
            <div
              className={
                done
                  ? 'timeline-item done'
                  : index === 0 && !submitted
                  ? 'timeline-item current'
                  : 'timeline-item'
              }
              key={label}
            >
              <span>{done ? <Check size={15} /> : index + 1}</span>
              <div>
                <strong>{label}</strong>
                <p>
                  {done
                    ? 'Mock status updated 26 Aug 2026'
                    : index === 0
                    ? 'Continue your saved renewal to move forward.'
                    : 'Upcoming mock stage'}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="status-next">
          <div>
            <Info size={21} />
            <p>
              {submitted
                ? 'Next: your mock application will move to record review.'
                : 'Next: complete your saved renewal journey.'}
            </p>
          </div>
          <Button variant="secondary" onClick={() => navigate(submitted ? '/help' : '/renew')}>
            {submitted ? 'Get help' : 'Continue application'} <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </PageIntro>
  );
}
