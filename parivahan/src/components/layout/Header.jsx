import { useNavigate, useLocation } from 'react-router-dom';
import { List, Compass, X, Signpost, CaretDown, IdentificationCard, FileText } from '@phosphor-icons/react';
import { useState } from 'react';
import Button from '../ui/Button.jsx';
import { useApplication } from '../../app/providers/ApplicationProvider.jsx';
import { useGuidedMode } from '../../features/guided-mode/GuidedModeProvider.jsx';
import NavigationPanel from '../navigation/NavigationPanel.jsx';
import officialLogo from '../../assets/images/official-logo.jpg';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { app } = useApplication();
  const { active: guideActive, openPanel, stopGuide } = useGuidedMode();

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <header className="site-header">
      {/* Real Government Portal Style Top Bar */}
      <div className="gov-topbar">
        <div className="shell gov-topbar-inner">
          <div className="gov-branding">
            <span>GOVERNMENT OF INDIA</span>
            <span className="gov-separator">|</span>
            <span>MINISTRY OF ROAD TRANSPORT & HIGHWAYS</span>
          </div>
          <div className="gov-actions">
            <button>Skip to Main Content</button>
            <button onClick={() => navigate('/accessibility')}>Accessibility</button>
            <button>A-</button>
            <button>A</button>
            <button>A+</button>
          </div>
        </div>
      </div>

      <div className="shell nav-wrap">
        <button className="wordmark" onClick={() => navigate('/')} aria-label="Pariwahan Saathi home">
          <span className="brand-fallback" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src={officialLogo} alt="Pariwahan Saathi Logo" style={{ height: '48px', width: 'auto', borderRadius: '4px' }} />
            <div className="brand-text">
              <span>Pariwahan <b>Saathi</b></span>
              <small>Citizen Service Portal</small>
            </div>
          </span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          
          <button onClick={() => { navigate('/'); setMenuOpen(false); }}>Home</button>

          <div className="nav-dropdown" onMouseLeave={() => setActiveDropdown(null)}>
            <button className="nav-dropdown-trigger" onMouseEnter={() => toggleDropdown('ll')} onClick={() => toggleDropdown('ll')}>
              Learner Licence <CaretDown size={14} weight="bold" />
            </button>
            {activeDropdown === 'll' && (
              <div className="nav-dropdown-menu">
                <button onClick={() => navigate('/auth/ekyc?service=ll')}>Application for New Learner Licence</button>
                <button onClick={() => navigate('/services/expired-ll')}>Expired Learner Licence Issue Again</button>
                <button onClick={() => navigate('/services/ll-edit')}>Services on Learner Licence</button>
                <button onClick={() => navigate('/services/ll-print')}>Print Learner Licence (Form 3)</button>
              </div>
            )}
          </div>

          <div className="nav-dropdown" onMouseLeave={() => setActiveDropdown(null)}>
            <button className="nav-dropdown-trigger" onMouseEnter={() => toggleDropdown('dl')} onClick={() => toggleDropdown('dl')}>
              Driving Licence <CaretDown size={14} weight="bold" />
            </button>
            {activeDropdown === 'dl' && (
              <div className="nav-dropdown-menu">
                <button onClick={() => navigate('/services/new-dl')}>Apply for New Driving Licence</button>
                <button onClick={() => navigate('/auth/ekyc?service=renew')}>Services on DL (Renewal/Duplicate)</button>
                <button onClick={() => navigate('/services/dl-extract')}>DL Extract</button>
                <button onClick={() => navigate('/services/dl-print')}>Print Driving Licence</button>
              </div>
            )}
          </div>

          <div className="nav-dropdown" onMouseLeave={() => setActiveDropdown(null)}>
            <button className="nav-dropdown-trigger" onMouseEnter={() => toggleDropdown('other')} onClick={() => toggleDropdown('other')}>
              Other Services <CaretDown size={14} weight="bold" />
            </button>
            {activeDropdown === 'other' && (
              <div className="nav-dropdown-menu">
                <button onClick={() => navigate('/services/conductor')}>Conductor Licence</button>
                <button onClick={() => navigate('/services/idp')}>International Driving Permit (IDP)</button>
                <button onClick={() => navigate('/services/appointments')}>Appointments</button>
              </div>
            )}
          </div>

          <button onClick={() => { navigate('/status'); setMenuOpen(false); }}>Application Status</button>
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
            className="menu-button-premium"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open navigation panel"
          >
            <List size={28} weight="bold" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      <NavigationPanel isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
