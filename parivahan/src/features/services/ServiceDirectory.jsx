import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MagnifyingGlass, ArrowRight, ClipboardText } from '@phosphor-icons/react';
import PageIntro from '../../components/layout/PageIntro.jsx';
import { SERVICES } from '../../data/mock/mockServices.js';

export default function ServiceDirectory() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const visible = SERVICES.filter((service) =>
    service.title.toLowerCase().includes(search.toLowerCase()) ||
    service.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageIntro title="Find a driving service" text="Use clear task names to start your mock service journey.">
      <div className="search-box">
        <MagnifyingGlass size={21} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Try: renew my licence, book an appointment"
          aria-label="Search services"
        />
      </div>
      <div className="service-grid">
        {visible.map((service) => (
          <article className="service-card" key={service.id}>
            {service.tag && <span className="tag">{service.tag}</span>}
            <ClipboardText size={28} weight="duotone" />
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            <button
              className="text-link"
              onClick={() => {
                if (service.action === 'renew') {
                  navigate('/auth/ekyc?service=renew');
                } else if (service.route === '/services/ll') {
                  navigate('/auth/ekyc?service=ll');
                } else {
                  navigate(service.route);
                }
              }}
            >
              Open service <ArrowRight size={17} />
            </button>
          </article>
        ))}
      </div>
    </PageIntro>
  );
}
