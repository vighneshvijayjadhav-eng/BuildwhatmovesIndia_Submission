import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Compass, ClipboardText, Timer, CaretRight, X } from '@phosphor-icons/react';
import { useGuidedMode } from './GuidedModeProvider.jsx';
import { useApplication } from '../../app/providers/ApplicationProvider.jsx';

export default function GuidedModeLauncher() {
  const { active, panelOpen, openPanel, closePanel, startTask, stopGuide } = useGuidedMode();
  const navigate = useNavigate();
  const location = useLocation();
  const { app } = useApplication();

  // Hide only on the initial state selection screen
  if (location.pathname === '/' && !app.state) {
    return null;
  }

  const handleStartRenewal = () => {
    startTask('renew-licence');
    navigate('/renew');
  };

  if (active) {
    return (
      <button
        className="guide-fab guide-fab-active"
        onClick={openPanel}
        aria-label="Guided Mode active"
      >
        <Compass size={26} weight="duotone" />
        <span>Guided Mode Active</span>
      </button>
    );
  }

  if (panelOpen) {
    const showComingSoon = () => alert("This feature is currently under development. Please check back later.");

    return (
      <aside className="guide-panel" role="dialog" aria-modal="true" aria-label="Guided Mode">
        <button className="panel-close" onClick={closePanel} aria-label="Close Guided Mode">
          <X size={20} />
        </button>
        <span className="guide-panel-icon">
          <Compass size={29} weight="duotone" />
        </span>
        <h2>Guided Mode</h2>
        <p>Choose a task. We will point to the next action on the real page, then wait for you to decide and act.</p>
        
        <div style={{ maxHeight: '45vh', overflowY: 'auto', paddingRight: '8px', marginBottom: '8px' }}>
          <button className="guide-choice" onClick={() => { startTask('applyLL'); navigate('/auth/ekyc?service=ll'); }}>
            <ClipboardText size={20} />
            <span>
              <strong>Apply for Learner's Licence</strong>
              <small>Start the new 4-step wizard guide</small>
            </span>
            <CaretRight size={19} />
          </button>
          
          <button className="guide-choice" onClick={handleStartRenewal}>
            <ClipboardText size={20} />
            <span>
              <strong>Renew my driving licence</strong>
              <small>Start the complete guided journey</small>
            </span>
            <CaretRight size={19} />
          </button>
          
          <button className="guide-choice muted" onClick={showComingSoon}>
            <ClipboardText size={20} />
            <span>
              <strong>Apply for Duplicate DL</strong>
              <small>Feature under development</small>
            </span>
          </button>

          <button className="guide-choice muted" onClick={showComingSoon}>
            <ClipboardText size={20} />
            <span>
              <strong>Apply for Change of Address</strong>
              <small>Feature under development</small>
            </span>
          </button>
          
          <button className="guide-choice muted" onClick={showComingSoon}>
            <ClipboardText size={20} />
            <span>
              <strong>Name Correction</strong>
              <small>Feature under development</small>
            </span>
          </button>

          <button className="guide-choice muted" onClick={() => { closePanel(); navigate('/status'); }}>
            <Timer size={20} />
            <span>
              <strong>Track an application</strong>
              <small>Available without guidance in this demo</small>
            </span>
          </button>
        </div>
        
        <button className="text-link panel-stop" onClick={closePanel}>Not now</button>
      </aside>
    );
  }

  return (
    <button className="guide-fab" onClick={openPanel} aria-label="Open Guided Mode">
      <Compass size={26} weight="duotone" />
      <span>Guided Mode</span>
    </button>
  );
}
