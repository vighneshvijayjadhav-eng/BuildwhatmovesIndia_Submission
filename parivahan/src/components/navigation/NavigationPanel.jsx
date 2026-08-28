import { X, UserCircle, FileText, IdentificationCard, Signpost, CaretRight, Question, MapPin, Receipt, Clock } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function NavigationPanel({ isOpen, onClose }) {
  const navigate = useNavigate();

  // Prevent background scrolling when panel is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const navGroups = [
    {
      title: 'Learner Licence',
      icon: <FileText size={22} weight="duotone" />,
      links: [
        { label: 'Apply for New Learner Licence', path: '/services/ll' },
        { label: 'Edit Learner Licence Application', path: '/services/ll-edit' },
        { label: 'Print Learner Licence (Form 3)', path: '/services/ll-print' }
      ]
    },
    {
      title: 'Driving Licence',
      icon: <IdentificationCard size={22} weight="duotone" />,
      links: [
        { label: 'Apply for New Driving Licence', path: '/services/new-dl' },
        { label: 'Services on DL (Renewal/Duplicate)', path: '/renew' },
        { label: 'DL Extract', path: '/services/dl-extract' },
        { label: 'Print Driving Licence', path: '/services/dl-print' }
      ]
    },
    {
      title: 'Other Services',
      icon: <Signpost size={22} weight="duotone" />,
      links: [
        { label: 'Conductor Licence', path: '/services/conductor' },
        { label: 'International Driving Permit', path: '/services/idp' },
        { label: 'Appointments', path: '/services/appointments' }
      ]
    }
  ];

  const handleNav = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`nav-panel-backdrop ${isOpen ? 'open' : ''}`} 
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className={`nav-panel ${isOpen ? 'open' : ''}`}>
        <div className="nav-panel-header">
          <div className="nav-brand">
            <span className="wordmark-mark" style={{ width: 36, height: 36, borderRadius: 8 }}>
              <Signpost size={22} weight="fill" />
            </span>
            <div className="brand-text">
              <span style={{ fontSize: '18px' }}>Pariwahan <b>Saathi</b></span>
              <small style={{ fontSize: '10px' }}>Menu</small>
            </div>
          </div>
          <button className="nav-panel-close" onClick={onClose} aria-label="Close menu">
            <X size={24} weight="bold" />
          </button>
        </div>

        <div className="nav-panel-content">
          {/* User Profile Mock */}
          <div className="nav-profile-card">
            <UserCircle size={48} weight="duotone" color="#155EEF" />
            <div className="nav-profile-info">
              <h4>Welcome, Citizen</h4>
              <p>View your active applications</p>
            </div>
            <button className="nav-profile-btn" onClick={() => handleNav('/status')}>
              <CaretRight size={20} weight="bold" />
            </button>
          </div>

          {/* Quick Stats/Actions */}
          <div className="nav-quick-actions">
            <button onClick={() => handleNav('/status')} className="nav-action-btn">
              <Clock size={20} weight="duotone" />
              <span>Status</span>
            </button>
            <button onClick={() => handleNav('/services/appointments')} className="nav-action-btn">
              <MapPin size={20} weight="duotone" />
              <span>RTOs</span>
            </button>
            <button onClick={() => handleNav('/')} className="nav-action-btn">
              <Receipt size={20} weight="duotone" />
              <span>Fees</span>
            </button>
            <button onClick={() => handleNav('/help')} className="nav-action-btn">
              <Question size={20} weight="duotone" />
              <span>Help</span>
            </button>
          </div>

          <hr className="nav-divider" />

          {/* Main Navigation Links */}
          <div className="nav-groups-container">
            {navGroups.map((group, idx) => (
              <div className="nav-group" key={idx}>
                <div className="nav-group-header">
                  {group.icon}
                  <h3>{group.title}</h3>
                </div>
                <div className="nav-group-links">
                  {group.links.map((link, lIdx) => (
                    <button 
                      key={lIdx} 
                      className="nav-link-btn"
                      onClick={() => handleNav(link.path)}
                    >
                      {link.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
