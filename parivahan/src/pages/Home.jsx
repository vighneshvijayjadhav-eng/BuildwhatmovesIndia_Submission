import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MagnifyingGlass, Student, IdentificationCard, FileText, Compass, Users, MapPin, Download, CheckSquareOffset, Buildings, ClockCounterClockwise, CreditCard, VideoCamera, MonitorPlay, Timer, Info, CheckCircle, Warning, Clock } from '@phosphor-icons/react';
import StateSelection from '../features/services/StateSelection.jsx';
import { useApplication } from '../app/providers/ApplicationProvider.jsx';
import { useGuidedMode } from '../features/guided-mode/GuidedModeProvider.jsx';
import mockDl from '../assets/images/mock-dl.jpg';
import stateBanner from '../assets/images/state-banner.jpg';

export default function Home() {
  const navigate = useNavigate();
  const { app, startRenewal, updateApp } = useApplication();
  const { openPanel } = useGuidedMode();
  const [activeState, setActiveState] = useState(app.state || '');
  const [searchQuery, setSearchQuery] = useState('');

  const handleStateSelect = (state) => {
    setActiveState(state);
    updateApp({ state });
  };

  const modules = [
    {
      id: 'onboarding',
      title: 'New Licence Onboarding',
      description: 'First-time applications for learners and drivers',
      services: [
        { id: 'apply-ll', title: 'Apply for Learner Licence', icon: Student, route: '/auth/ekyc?service=ll', tag: 'Guided Demo' },
        { id: 'apply-dl', title: 'Apply for Driving Licence', icon: IdentificationCard, route: '/services/dl' },
      ]
    },
    {
      id: 'modifications',
      title: 'Licence Modification & Services',
      description: 'Renewals, replacements, and updates',
      services: [
        { id: 'dl-services', title: 'DL Services (Replace/Others)', icon: FileText, route: '/services/dl-master' },
        { id: 'renew', title: 'Apply for DL Renewal', icon: ClockCounterClockwise, route: '/auth/ekyc?service=renew', action: () => { navigate('/auth/ekyc?service=renew'); }, tag: 'Guided Demo' },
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
            <h1>Welcome to Pariwahan Saathi</h1>
            <p>The Official Mock Portal of the Ministry of Road Transport & Highways. <strong>{activeState}</strong> <button className="text-link-quiet" onClick={() => setActiveState('')}>(Change State)</button></p>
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
            <button className="text-link" onClick={() => navigate('/auth/ekyc?service=ll')}>
              Start Learner Licence Demo <ArrowRight size={17} />
            </button>
          </div>
          <div className="guide-explainer">
            <img src={mockDl} alt="Mock Driving Licence" style={{ width: '100%', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.15)', marginBottom: '16px' }} />
            <Compass size={32} weight="duotone" />
            <strong>Dynamic, Non-intrusive</strong>
            <span>Reacts as you type, perfectly highlighting the next field you need.</span>
          </div>
        </div>
      </section>

      <section className="shell" style={{ marginTop: '40px' }}>
        <img src={stateBanner} alt="Indian Highway Infrastructure" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 12px 32px rgba(0,0,0,0.1)' }} />
      </section>

      <section className="shell" style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '32px', borderRadius: '12px', border: '1px solid var(--border)' }}>
          <h2 style={{ color: 'var(--primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><FileText size={24} /> Latest Circulars</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li style={{ paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
              <strong style={{ display: 'block', color: 'var(--text-main)', marginBottom: '4px' }}>Integration of Fastag with Vahan Portal</strong>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>MoRTH - Published on 15 Aug 2026</span>
            </li>
            <li style={{ paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
              <strong style={{ display: 'block', color: 'var(--text-main)', marginBottom: '4px' }}>Revised Guidelines for International Driving Permit</strong>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>Transport Department - Published on 02 Aug 2026</span>
            </li>
            <li>
              <strong style={{ display: 'block', color: 'var(--text-main)', marginBottom: '4px' }}>Mandatory Aadhaar eKYC for DL Renewal</strong>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>UIDAI Notification - Published on 20 Jul 2026</span>
            </li>
          </ul>
        </div>
        
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '32px', borderRadius: '12px', border: '1px solid var(--border)' }}>
          <h2 style={{ color: 'var(--primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><Info size={24} /> Public Notices</h2>
          <p style={{ color: 'var(--text-main)', lineHeight: '1.6', marginBottom: '16px' }}>
            Citizens are advised that all RTO services have been completely digitized. Do not pay any cash to touts or agents. All fees must be paid online via the official payment gateway.
          </p>
          <div style={{ backgroundColor: '#fff3cd', border: '1px solid #ffeeba', color: '#856404', padding: '16px', borderRadius: '8px', fontSize: '14px', lineHeight: '1.5' }}>
            <strong>Important Update:</strong> Processing of Smart Card Driving Licences may take an additional 7-10 working days due to a shortage of microchip supply at the central manufacturing facility.
          </div>
        </div>
      </section>

      <section className="about-parivahan shell" style={{ marginTop: '40px', padding: '40px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border)' }}>
        <h2 style={{ color: 'var(--primary)', marginBottom: '16px' }}>About Parivahan Sewa</h2>
        <p style={{ color: 'var(--text-main)', lineHeight: '1.6', marginBottom: '16px' }}>
          The Ministry of Road Transport & Highways (MoRTH) has been facilitating computerization of over 1300+ Road Transport Offices (RTOs) across the country. RTOs issue Driving Licences, Registration of Vehicles, and collect Revenue for the respective States. 
        </p>
        <p style={{ color: 'var(--text-main)', lineHeight: '1.6', marginBottom: '16px' }}>
          <strong>Pariwahan Saathi</strong> is an advanced, user-friendly portal designed to provide citizens with seamless access to these services. With features like Aadhaar-based eKYC, digital document verification, and our innovative Guided Mode, applying for and renewing licences has never been easier or more secure.
        </p>
        <div style={{ display: 'flex', gap: '24px', marginTop: '32px' }}>
          <div style={{ flex: 1, padding: '20px', backgroundColor: 'var(--bg-main)', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '28px', color: 'var(--primary)', margin: '0 0 8px' }}>25M+</h3>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--muted)' }}>Driving Licences Issued</p>
          </div>
          <div style={{ flex: 1, padding: '20px', backgroundColor: 'var(--bg-main)', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '28px', color: 'var(--primary)', margin: '0 0 8px' }}>1300+</h3>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--muted)' }}>RTOs Computerized</p>
          </div>
          <div style={{ flex: 1, padding: '20px', backgroundColor: 'var(--bg-main)', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '28px', color: 'var(--primary)', margin: '0 0 8px' }}>100%</h3>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--muted)' }}>Digital Process</p>
          </div>
        </div>
      </section>
    </>
  );
}
