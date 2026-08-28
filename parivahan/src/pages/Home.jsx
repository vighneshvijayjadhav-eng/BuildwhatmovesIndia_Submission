import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MagnifyingGlass, Student, IdentificationCard, FileText, Compass, Users, MapPin, Download, CheckSquareOffset, Buildings, ClockCounterClockwise, CreditCard, VideoCamera, MonitorPlay, Timer, Info, CheckCircle, Warning, Clock } from '@phosphor-icons/react';
import StateSelection from '../features/services/StateSelection.jsx';
import { useApplication } from '../app/providers/ApplicationProvider.jsx';
import { useGuidedMode } from '../features/guided-mode/GuidedModeProvider.jsx';

export default function Home() {
  const navigate = useNavigate();
  const { app, startRenewal } = useApplication();
  const { openPanel } = useGuidedMode();
  const [activeState, setActiveState] = useState(app.state || '');
  const [searchQuery, setSearchQuery] = useState('');

  const handleStateSelect = (state) => setActiveState(state);

  const modules = [
    {
      id: 'onboarding',
      title: 'New Licence Onboarding',
      description: 'First-time applications for learners and drivers',
      services: [
        { id: 'apply-ll', title: 'Apply for Learner Licence', icon: Student, route: '/services/ll', tag: 'Guided Demo' },
        { id: 'apply-dl', title: 'Apply for Driving Licence', icon: IdentificationCard, route: '/services/dl' },
      ]
    },
    {
      id: 'modifications',
      title: 'Licence Modification & Services',
      description: 'Renewals, replacements, and updates',
      services: [
        { id: 'dl-services', title: 'DL Services (Replace/Others)', icon: FileText, route: '/services/dl-master' },
        { id: 'renew', title: 'Apply for DL Renewal', icon: ClockCounterClockwise, route: '/renew', action: () => { startRenewal(); navigate('/renew'); }, tag: 'Guided Demo' },
        { id: 'duplicate', title: 'Apply for Duplicate DL', icon: FileText, route: '/services/duplicate' },
        { id: 'address', title: 'Apply for Change of Address', icon: Buildings, route: '/services/address' },
        { id: 'name', title: 'Name Correction', icon: IdentificationCard, route: '/services/name' },
        { id: 'idp', title: 'International Driving Permit (IDP)', icon: Compass, route: '/services/idp' },
        { id: 'add-class', title: 'Add Class of Vehicles', icon: IdentificationCard, route: '/services/add-class' },
      ]
    },
    {
      id: 'workflow',
      title: 'Workflow & Processing',
      description: 'Upload documents, pay fees, and book slots',
      services: [
        { id: 'upload-doc', title: 'Upload Document', icon: Download, route: '/services/upload' },
        { id: 'fee', title: 'Fee Payments', icon: CreditCard, route: '/services/fee' },
        { id: 'appointments', title: 'Appointments / Slot Booking', icon: Timer, route: '/services/appointments' },
      ]
    },
    {
      id: 'testing',
      title: 'Testing & Certification',
      description: 'Tutorials and online examinations',
      services: [
        { id: 'tutorial', title: 'Tutorial for LL Test', icon: VideoCamera, route: '/services/tutorial' },
        { id: 'stall', title: 'Online LLTest - STALL', icon: MonitorPlay, route: '/services/stall' },
      ]
    },
    {
      id: 'utility',
      title: 'Utility & Recovery',
      description: 'Track, manage, and extract your records',
      services: [
        { id: 'status', title: 'Application Status', icon: Info, route: '/status' },
        { id: 'resume', title: 'Complete Pending Application', icon: CheckSquareOffset, route: '/resume' },
        { id: 'check-payment', title: 'Check Payment Status', icon: CheckCircle, route: '/services/check-payment' },
        { id: 'print', title: 'Print Application Forms', icon: FileText, route: '/services/print' },
        { id: 'extract', title: 'DL Extract', icon: MagnifyingGlass, route: '/services/extract' },
        { id: 'mobile', title: 'Mobile Number Update', icon: IdentificationCard, route: '/services/mobile' },
        { id: 'withdraw', title: 'Service Withdraw', icon: Warning, route: '/services/withdraw' },
        { id: 'doctor', title: 'Find Doctor', icon: Users, route: '/services/doctor' },
      ]
    }
  ];

  if (!activeState) {
    return <StateSelection onSelect={handleStateSelect} />;
  }

  // Filter services by search query
  const allServices = modules.flatMap(m => m.services);
  const searchResults = searchQuery 
    ? allServices.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : null;

  return (
    <>
      <section className="search-hero">
        <div className="shell">
          <div className="search-hero-content">
            <h1>What would you like to do today?</h1>
            <p>State selected: <strong>{activeState}</strong> <button className="text-link-quiet" onClick={() => setActiveState('')}>(Change)</button></p>
            <div className="main-search-bar">
              <MagnifyingGlass size={24} weight="bold" />
              <input 
                type="text" 
                placeholder="Search for a service, e.g. 'Renew DL', 'Learner Licence'..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="modules-dashboard shell">
        {searchResults ? (
          <div className="search-results-view">
            <h2>Search Results</h2>
            <div className="dashboard-grid">
              {searchResults.length === 0 ? <p>No services found.</p> : searchResults.map(srv => {
                const Icon = srv.icon;
                return (
                  <button 
                    key={srv.id} 
                    className={`dashboard-card ${srv.tag ? 'highlight-card' : ''}`}
                    onClick={srv.action || (() => navigate(srv.route))}
                  >
                    {srv.tag && <span className="card-tag">{srv.tag}</span>}
                    <Icon size={32} weight="duotone" className="card-icon" />
                    <h3>{srv.title}</h3>
                  </button>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="modules-layout">
            {modules.map(mod => (
              <div key={mod.id} className="module-group">
                <div className="module-header">
                  <h2>{mod.title}</h2>
                  <p>{mod.description}</p>
                </div>
                <div className="dashboard-grid">
                  {mod.services.map(srv => {
                    const Icon = srv.icon;
                    return (
                      <button 
                        key={srv.id} 
                        className={`dashboard-card ${srv.tag ? 'highlight-card' : ''}`}
                        onClick={srv.action || (() => navigate(srv.route))}
                      >
                        {srv.tag && <span className="card-tag">{srv.tag}</span>}
                        <Icon size={28} weight="duotone" className="card-icon" />
                        <h3>{srv.title}</h3>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      
      <section className="home-content shell">
        <div className="service-feature">
          <div>
            <h2>Try the New Guided Mode</h2>
            <p>Our intelligent assistant is available on the highlighted demo forms. It dynamically responds to your inputs and safely guides you without blurring the screen.</p>
            <button className="text-link" onClick={() => navigate('/services/ll')}>
              Start Learner Licence Demo <ArrowRight size={17} />
            </button>
          </div>
          <div className="guide-explainer">
            <Compass size={32} weight="duotone" />
            <strong>Dynamic, Non-intrusive</strong>
            <span>Reacts as you type, perfectly highlighting the next field you need.</span>
          </div>
        </div>
      </section>
    </>
  );
}
