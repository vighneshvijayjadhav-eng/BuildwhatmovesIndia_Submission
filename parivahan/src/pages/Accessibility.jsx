import { UserCircle, Compass, Info, PlayCircle } from '@phosphor-icons/react';
import PageIntro from '../components/layout/PageIntro.jsx';

export default function Accessibility() {
  return (
    <PageIntro title="Accessibility and language" text="This concept is designed around predictable, citizen-first public-service patterns.">
      <div className="access-grid">
        <article>
          <UserCircle size={30} weight="duotone" />
          <h2>Clear form labels</h2>
          <p>Every input has a visible label, helpful examples, and nearby recovery messages.</p>
        </article>
        <article>
          <Compass size={30} weight="duotone" />
          <h2>Keyboard friendly</h2>
          <p>Use Tab to move between controls. Guided Mode is always dismissible.</p>
        </article>
        <article>
          <Info size={30} weight="duotone" />
          <h2>Readable feedback</h2>
          <p>Errors explain what happened and what you can do next without relying on colour alone.</p>
        </article>
        <article>
          <PlayCircle size={30} weight="duotone" />
          <h2>Motion with purpose</h2>
          <p>Transitions are minimal and reduce when your device asks for less motion.</p>
        </article>
      </div>
    </PageIntro>
  );
}
