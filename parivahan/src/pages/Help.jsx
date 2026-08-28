import { useNavigate } from 'react-router-dom';
import { ArrowRight, Phone, FileText, GearSix, ShieldCheck } from '@phosphor-icons/react';
import PageIntro from '../components/layout/PageIntro.jsx';

export default function Help() {
  const navigate = useNavigate();
  return (
    <PageIntro title="Help that keeps you in control" text="Find plain-language guidance for this fictional concept service.">
      <div className="help-layout">
        <div className="help-list">
          <article>
            <Phone size={26} weight="duotone" />
            <div>
              <h2>Need help with a step?</h2>
              <p>Open Guided Mode for contextual instructions that point to the next action.</p>
              <button className="text-link" onClick={() => navigate('/renew')}>
                Open renewal journey <ArrowRight size={17} />
              </button>
            </div>
          </article>
          <article>
            <FileText size={26} weight="duotone" />
            <div>
              <h2>Document problem?</h2>
              <p>Try the local compression recovery on the document step. Your original file stays unchanged.</p>
            </div>
          </article>
          <article>
            <GearSix size={26} weight="duotone" />
            <div>
              <h2>Accessibility options</h2>
              <p>Review keyboard, text, motion, and colour guidance for the concept.</p>
              <button className="text-link" onClick={() => navigate('/accessibility')}>
                View accessibility <ArrowRight size={17} />
              </button>
            </div>
          </article>
        </div>
        <aside className="help-aside">
          <ShieldCheck size={30} weight="duotone" />
          <h2>What this demo does not do</h2>
          <p>It does not use real government records, process applications, collect identity information, or take payments.</p>
        </aside>
      </div>
    </PageIntro>
  );
}
