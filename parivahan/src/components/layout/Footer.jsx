import { useNavigate } from 'react-router-dom';
import { Signpost } from '@phosphor-icons/react';

function Brand() {
  return (
    <>
      <img
        className="brand-asset"
        src="/project-wordmark.svg"
        alt="Pariwahan Saathi"
        onLoad={(e) => { e.currentTarget.nextElementSibling.style.display = 'none'; }}
        onError={(e) => { e.currentTarget.style.display = 'none'; }}
      />
      <span className="brand-fallback">
        <span className="wordmark-mark"><Signpost size={23} weight="fill" /></span>
        <span>Pariwahan <b>Saathi</b></span>
      </span>
    </>
  );
}

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="site-footer">
      <div className="shell footer-wrap">
        <div>
          <button className="wordmark footer-mark" onClick={() => navigate('/')}>
            <Brand />
          </button>
          <p>Driving services, made simpler.</p>
        </div>
        <div className="footer-links">
          <button onClick={() => navigate('/services')}>Services</button>
          <button onClick={() => navigate('/accessibility')}>Accessibility</button>
          <button onClick={() => navigate('/help')}>Help</button>
        </div>
        <p className="footer-note">Independent concept prototype. Not an official government website.</p>
      </div>
    </footer>
  );
}
