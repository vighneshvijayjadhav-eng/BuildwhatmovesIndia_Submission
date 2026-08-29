import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { useGuidedMode } from './GuidedModeProvider.jsx';
import { getWorkflowById as getRenewWorkflow } from './workflows/renewLicence.js';
import { applyLLWorkflow } from '../../data/workflows/applyLL.js';
import { authEkycWorkflow } from '../../data/workflows/auth_ekyc.js';

// Centralized workflow fetching
function getWorkflowById(id) {
  if (id === 'applyLL') return applyLLWorkflow;
  if (id === 'auth_ekyc') return authEkycWorkflow;
  return getRenewWorkflow(id);
}

export default function GuidedModeEngine() {
  const { active, selectedTask, currentStepIndex, nextStep, prevStep, stopGuide, clearTask, resumeTask, goToStep } = useGuidedMode();
  const [targetRect, setTargetRect] = useState(null);
  const [panelPos, setPanelPos] = useState(null);
  const [targetFound, setTargetFound] = useState(false);
  const containerRef = useRef(null);
  
  // Track if we just auto-advanced to prevent double-skipping
  const autoAdvanceDebounce = useRef(false);

  const workflow = selectedTask ? getWorkflowById(selectedTask) : null;
  const step = workflow?.steps?.[currentStepIndex] ?? null;

  const [showWhy, setShowWhy] = useState(false);
  const [hasAutoStarted, setHasAutoStarted] = useState(false);

  // Auto-sync starting step with the current page
  useEffect(() => {
    if (!active) {
      setHasAutoStarted(false);
      return;
    }
    if (active && workflow && !hasAutoStarted) {
      setHasAutoStarted(true);
      for (let i = 0; i < workflow.steps.length; i++) {
        if (document.querySelector(workflow.steps[i].target)) {
          if (i > 0) goToStep(i);
          break;
        }
      }
    }
  }, [active, workflow, hasAutoStarted, goToStep]);

  // Reset "Why" when step changes
  useEffect(() => {
    setShowWhy(false);
  }, [currentStepIndex]);

  // Compute active section index for the progress indicator
  const activeSectionIndex = useMemo(() => {
    if (!workflow?.sections || !step) return 0;
    return workflow.sections.findIndex(s => s.id === step.section);
  }, [workflow, step]);

  const measureTarget = useCallback(() => {
    if (!step?.target) {
      setTargetFound(false);
      setTargetRect(null);
      setPanelPos(null);
      return;
    }
    const el = document.querySelector(step.target);
    if (!el) {
      setTargetFound(false);
      setTargetRect(null);
      // Default position: bottom-right area when target not found
      setPanelPos({ top: window.innerHeight - 200, left: window.innerWidth - 310 });
      return;
    }
    const rect = el.getBoundingClientRect();
    setTargetRect(rect);
    setTargetFound(true);
    const isMobile = window.innerWidth <= 880;
    
    if (isMobile) {
      setPanelPos({ isMobile: true });
      return;
    }

    const panelWidth = 290;
    const panelHeight = 140;
    const margin = 14;
    
    // Position panel relative to viewport (fixed)
    let top = rect.bottom + margin;
    let left = rect.left;

    if (left + panelWidth > window.innerWidth - margin) {
      left = window.innerWidth - panelWidth - margin;
    }
    if (left < margin) left = margin;
    
    if (top + panelHeight > window.innerHeight - margin) {
      top = rect.top - panelHeight - margin;
    }
    if (top < margin) {
      top = margin;
    }

    setPanelPos({ top, left });
  }, [step]);

  // RequestAnimationFrame loop for silky smooth target tracking
  useEffect(() => {
    if (!active || !step) return;
    
    measureTarget();
    
    let animationFrameId;
    const loop = () => {
      measureTarget();
      animationFrameId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [active, step, measureTarget]);

  // V2 POLLING ENGINE: Bulletproof Dynamic Progression
  useEffect(() => {
    if (!active || !step?.target) return;
    
    const checkTargetValue = () => {
      const el = document.querySelector(step.target);
      if (!el) return false;
      
      let isValid = false;
      
      if (el.tagName === 'INPUT' || el.tagName === 'SELECT') {
        if (el.type === 'checkbox' || el.type === 'radio') {
          isValid = el.checked;
        } else if (el.type === 'file') {
          isValid = el.files && el.files.length > 0;
        } else {
          isValid = el.value.trim().length > 0;
        }
      } else {
        // Target is a wrapper, check if ANY input inside it has been interacted with
        const inputs = el.querySelectorAll('input, select');
        for (const input of inputs) {
          if (input.type === 'checkbox' || input.type === 'radio') {
            if (input.checked) { isValid = true; break; }
          } else if (input.type === 'file') {
            if (input.files && input.files.length > 0) { isValid = true; break; }
          } else {
            if (input.value.trim().length > 0) { isValid = true; break; }
          }
        }
      }
      
      return isValid;
    };

    const el = document.querySelector(step.target);
    
    // Fast-forward instantly if the field is already filled when this step becomes active
    if (el && el.tagName !== 'BUTTON' && checkTargetValue() && document.activeElement !== el && !el.contains(document.activeElement)) {
       nextStep();
       return;
    }

    // Poll the DOM 5 times a second for changes
    const intervalId = setInterval(() => {
      if (autoAdvanceDebounce.current) return;
      
      const currentEl = document.querySelector(step.target);
      if (currentEl && currentEl.tagName !== 'BUTTON' && checkTargetValue()) {
        autoAdvanceDebounce.current = true;
        setTimeout(() => {
          nextStep();
          autoAdvanceDebounce.current = false;
        }, 400);
      }
    }, 200);

    // Keep event delegation for button clicks
    const handleGlobalClick = (e) => {
      if (autoAdvanceDebounce.current) return;
      const clickEl = document.querySelector(step.target);
      if (clickEl && clickEl.tagName === 'BUTTON' && (e.target === clickEl || clickEl.contains(e.target))) {
        autoAdvanceDebounce.current = true;
        setTimeout(() => {
          nextStep();
          autoAdvanceDebounce.current = false;
        }, 200);
      }
    };
    
    document.addEventListener('click', handleGlobalClick, true);

    return () => {
      clearInterval(intervalId);
      document.removeEventListener('click', handleGlobalClick, true);
    };
  }, [active, step, nextStep]);

  // Highlighter class toggler
  useEffect(() => {
    if (!active || !step?.target) {
      document.querySelectorAll('.guide-target-active').forEach((el) => el.classList.remove('guide-target-active'));
      return;
    }
    const el = document.querySelector(step.target);
    if (el) el.classList.add('guide-target-active');
    
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > window.innerHeight) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    
    return () => {
      document.querySelectorAll('.guide-target-active').forEach((e) => e.classList.remove('guide-target-active'));
    };
  }, [active, step]);

  // ─── RENDER: Inactive / Resume button ────────────────────────────
  if (!active) {
    if (selectedTask) {
      return (
        <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999 }}>
          <button 
            onClick={resumeTask} 
            className="guide-fab guide-fab-active"
          >
            ▶ Resume Guided Mode
          </button>
        </div>
      );
    }
    return null;
  }

  // ─── RENDER: Completion screen ───────────────────────────────────
  if (active && workflow && currentStepIndex >= workflow.steps.length) {
    return (
      <div className="guided-mode-overlay completion-screen" aria-live="polite">
        <aside className="guide-instruction guide-completion">
          <div style={{ textAlign: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '2.2rem' }}>🎉</span>
          </div>
          <h2 style={{ textAlign: 'center', fontSize: '16px', margin: '0 0 6px' }}>You're all set!</h2>
          <p style={{ textAlign: 'center', margin: '0 0 12px', fontSize: '13px' }}>Your guided journey is complete.</p>
          
          <div style={{ padding: '10px 12px', backgroundColor: '#f0fdf4', borderRadius: '6px', color: '#166534', fontSize: '12px', lineHeight: '1.5', marginBottom: '12px' }}>
            <strong>Next steps:</strong> Follow any remaining on-screen instructions.
          </div>

          <div className="guide-step-nav" style={{ justifyContent: 'center', gap: '8px' }}>
            <button onClick={clearTask}>Exit Guide</button>
            <button onClick={() => { clearTask(); window.location.href = '/'; }} style={{ backgroundColor: 'var(--blue)', color: 'white' }}>Home</button>
          </div>
        </aside>
      </div>
    );
  }

  if (!step) return null;

  // ─── Build compact progress bar ──────────────────────────────────
  const totalSections = workflow?.sections?.length || 0;
  const currentSectionTitle = workflow?.sections?.[activeSectionIndex]?.title || '';

  // Use panelPos or a safe default
  const safePos = panelPos || { top: window.innerHeight - 200, left: window.innerWidth - 310 };

  return (
    <div ref={containerRef} className="guided-mode-overlay" aria-live="polite">
      {targetFound && targetRect && (
        <div
          className="guide-target-highlight"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: targetRect.width + 12,
            height: targetRect.height + 12,
            borderRadius: 8,
            pointerEvents: 'none',
            zIndex: 33,
            transform: `translate3d(${targetRect.left - 6}px, ${targetRect.top - 6}px, 0)`,
            boxShadow: '0 0 15px rgba(21, 94, 239, 0.4)', 
            border: '3px solid #155eef',
            transition: 'transform 0.25s cubic-bezier(0.2, 0, 0, 1), width 0.2s ease, height 0.2s ease'
          }}
        />
      )}
      <aside
        className="guide-instruction"
        style={
          safePos.isMobile 
            ? {
                position: 'fixed',
                bottom: '16px',
                left: '50%',
                transform: 'translateX(-50%)',
                margin: 0
              }
            : {
                position: 'fixed',
                top: 0,
                left: 0,
                transform: `translate3d(${safePos.left}px, ${safePos.top}px, 0)`,
                transition: 'transform 0.3s cubic-bezier(0.2, 0, 0, 1)',
              }
        }
      >
        {/* ── Header row: title + minimize ── */}
        <div className="guide-header">
          <span>Guided Mode</span>
          <button aria-label="Minimize guide" onClick={stopGuide}>−</button>
        </div>

        {/* ── Compact progress bar ── */}
        {totalSections > 0 && (
          <div className="guide-mini-progress">
            <div className="guide-mini-track">
              {workflow.sections.map((sec, idx) => (
                <div
                  key={sec.id}
                  className={`guide-mini-dot ${idx < activeSectionIndex ? 'done' : idx === activeSectionIndex ? 'active' : ''}`}
                  title={sec.title}
                />
              ))}
            </div>
            <span className="guide-mini-label">
              Step {activeSectionIndex + 1}/{totalSections} · {currentSectionTitle}
            </span>
          </div>
        )}

        {/* ── Instruction ── */}
        <h2>{step.instruction}</h2>
        
        {/* ── Why toggle ── */}
        <button 
          onClick={() => setShowWhy(!showWhy)}
          className="guide-why-toggle"
        >
          {showWhy ? '▾' : '▸'} Why do I need this?
        </button>
        {showWhy && (
          <p className="guide-why-content">
            {step.reason}
          </p>
        )}

        {!targetFound && <p className="guide-missing-target">Target not on this page. Use Skip to advance.</p>}
        
        {/* ── Navigation ── */}
        <div className="guide-step-nav">
          <button onClick={prevStep} disabled={currentStepIndex === 0}>Previous</button>
          <button onClick={stopGuide} className="guide-stop">Stop</button>
        </div>
      </aside>
    </div>
  );
}
