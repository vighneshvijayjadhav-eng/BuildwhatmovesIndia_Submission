import { useNavigate, useLocation } from 'react-router-dom';
import { List, Compass, X, Signpost } from '@phosphor-icons/react';
import { useState } from 'react';
import Button from '../ui/Button.jsx';
import { useApplication } from '../../app/providers/ApplicationProvider.jsx';
import { useGuidedMode } from '../../features/guided-mode/GuidedModeProvider.jsx';

function Brand() {
  return (
    <>
      <img
        className="brand-asset"
        src="/project-wordmark.svg"
        alt="Raah Sathi"
        onLoad={(e) => { e.currentTarget.nextElementSibling.style.display = 'none'; }}
        onError={(e) => { e.currentTarget.style.display = 'none'; }}
      />
      <span className="brand-fallback">
        <span className="wordmark-mark"><Signpost size={23} weight="fill" /></span>
        <span>Raah <b>Sathi</b></span>
      </span>
    </>
  );
}

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { app } = useApplication();
  const { active: guideActive, openPanel, stopGuide } = useGuidedMode();

  const links = [
    ['/', 'Home'],
    ['/services', 'Services'],
    ['/status', 'Track application'],
    ['/help', 'Help'],
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <button className="wordmark" onClick={() => navigate('/')} aria-label="Raah Sathi home">
          <Brand />
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {links.map(([to, label]) => (
            <button
              key={to}
              className={isActive(to) ? 'active' : ''}
              onClick={() => { navigate(to); setMenuOpen(false); }}
            >
              {label}
            </button>
          ))}
          <Button variant="quiet" onClick={() => navigate('/renew')}>
            Continue application
          </Button>
        </nav>
        <div className="nav-actions">
          {guideActive && (
            <button className="guide-status" onClick={openPanel}>
              <Compass size={18} />Guide active
            </button>
          )}
          {guideActive && (
            <button className="icon-button" onClick={stopGuide} aria-label="Stop Guided Mode">
              <X size={21} />
            </button>
          )}
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <List size={26} />
          </button>
        </div>
      </div>
    </header>
  );
}
