import { useEffect, useRef, useState, useCallback } from 'react';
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
  const { active, selectedTask, currentStepIndex, nextStep, prevStep, stopGuide, clearTask, resumeTask } = useGuidedMode();
  const [targetRect, setTargetRect] = useState(null);
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0 });
  const [targetFound, setTargetFound] = useState(false);
  const containerRef = useRef(null);
  
  // Track if we just auto-advanced to prevent double-skipping
  const autoAdvanceDebounce = useRef(false);

  const workflow = selectedTask ? getWorkflowById(selectedTask) : null;
  const step = workflow?.steps?.[currentStepIndex] ?? null;

  // Auto-close when completed
  useEffect(() => {
    if (active && workflow && currentStepIndex >= workflow.steps.length) {
      clearTask();
    }
  }, [active, currentStepIndex, workflow, clearTask]);

  const measureTarget = useCallback(() => {
    if (!step?.target) {
      setTargetFound(false);
      setTargetRect(null);
      return;
    }
    const el = document.querySelector(step.target);
    if (!el) {
      setTargetFound(false);
      setTargetRect(null);
      return;
    }
    const rect = el.getBoundingClientRect();
    setTargetRect(rect);
    setTargetFound(true);

    const panelWidth = 340;
    const panelHeight = 180;
    const margin = 20;
    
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
    
    // Fast-forward instantly if the field is already filled when this step becomes active (e.g., resuming guide)
    // We only do this if the element isn't currently focused, to allow the 400ms delay for active typing.
    if (el && el.tagName !== 'BUTTON' && checkTargetValue() && document.activeElement !== el && !el.contains(document.activeElement)) {
       nextStep();
       return;
    }

    // Poll the DOM 5 times a second for changes
    const intervalId = setInterval(() => {
      if (autoAdvanceDebounce.current) return;
      
      const currentEl = document.querySelector(step.target);
      // We don't poll buttons, they require physical clicks
      if (currentEl && currentEl.tagName !== 'BUTTON' && checkTargetValue()) {
        autoAdvanceDebounce.current = true;
        setTimeout(() => {
          nextStep();
          autoAdvanceDebounce.current = false;
        }, 400); // 400ms delay to let the user see what they typed before jumping
      }
    }, 200);

    // Keep event delegation for button clicks, use CAPTURE phase so it fires before React unmounts elements!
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

  if (!active || !step) {
    if (!active && selectedTask) {
      return (
        <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999 }}>
          <button 
            onClick={resumeTask} 
            style={{ padding: '12px 20px', borderRadius: '50px', backgroundColor: 'var(--blue)', color: 'white', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            ▶ Resume Guided Mode
          </button>
        </div>
      );
    }
    return null;
  }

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
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          transform: `translate3d(${panelPos.left}px, ${panelPos.top}px, 0)`,
          transition: 'transform 0.3s cubic-bezier(0.2, 0, 0, 1)',
        }}
      >
        <div>
          <span>Guided Mode</span>
          <button aria-label="Minimize guide" onClick={stopGuide}>−</button>
        </div>
        <h2>{step.instruction}</h2>
        <p>{step.reason}</p>
        {!targetFound && <p className="guide-missing-target">Target not visible. Scroll to find it.</p>}
        <div className="guide-step-nav">
          <button onClick={prevStep} disabled={currentStepIndex === 0}>Previous</button>
          <button onClick={nextStep}>Skip</button>
          <button onClick={stopGuide} className="guide-stop">Stop</button>
        </div>
      </aside>
    </div>
  );
}
