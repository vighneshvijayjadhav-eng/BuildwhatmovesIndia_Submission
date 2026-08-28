import { useEffect, useRef, useState, useCallback } from 'react';
import { useGuidedMode } from './GuidedModeProvider.jsx';
import { getWorkflowById } from './workflows/renewLicence.js';

export default function GuidedModeEngine() {
  const { active, selectedTask, currentStepIndex, nextStep, prevStep, stopGuide } = useGuidedMode();
  const [targetRect, setTargetRect] = useState(null);
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0 });
  const [targetFound, setTargetFound] = useState(false);
  const containerRef = useRef(null);
  const observerRef = useRef(null);

  const workflow = selectedTask ? getWorkflowById(selectedTask) : null;
  const step = workflow?.steps?.[currentStepIndex] ?? null;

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
    const margin = 16;
    let top = rect.bottom + margin + window.scrollY;
    let left = rect.left + window.scrollX;

    if (left + panelWidth > window.innerWidth - margin) {
      left = window.innerWidth - panelWidth - margin;
    }
    if (left < margin) left = margin;
    if (top + panelHeight > window.innerHeight + window.scrollY - margin) {
      top = rect.top + window.scrollY - panelHeight - margin;
    }

    setPanelPos({ top, left });
  }, [step]);

  useEffect(() => {
    if (!active || !step) return;
    measureTarget();
    const onResize = () => measureTarget();
    const onScroll = () => measureTarget();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, true);

    observerRef.current = new MutationObserver(() => measureTarget());
    observerRef.current.observe(document.body, { childList: true, subtree: true });

    const interval = setInterval(measureTarget, 500);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll, true);
      observerRef.current?.disconnect();
      clearInterval(interval);
    };
  }, [active, step, measureTarget]);

  useEffect(() => {
    if (!active || !step?.target) {
      document.querySelectorAll('.guide-target-active').forEach((el) => el.classList.remove('guide-target-active'));
      document.body.classList.remove('guide-deemphasis');
      return;
    }
    document.body.classList.add('guide-deemphasis');
    const el = document.querySelector(step.target);
    if (el) el.classList.add('guide-target-active');
    return () => {
      document.querySelectorAll('.guide-target-active').forEach((e) => e.classList.remove('guide-target-active'));
      document.body.classList.remove('guide-deemphasis');
    };
  }, [active, step]);

  if (!active || !step) return null;

  return (
    <div ref={containerRef} className="guided-mode-overlay" aria-live="polite">
      {targetFound && targetRect && (
        <div
          className="guide-target-highlight"
          style={{
            position: 'fixed',
            top: targetRect.top - 6,
            left: targetRect.left - 6,
            width: targetRect.width + 12,
            height: targetRect.height + 12,
            borderRadius: 10,
            pointerEvents: 'none',
            zIndex: 33,
            boxShadow: '0 0 0 9999px rgba(16, 42, 94, 0.15), 0 0 0 3px rgba(21, 94, 239, 0.35)',
          }}
        />
      )}
      <aside
        className="guide-instruction"
        style={{
          position: 'absolute',
          top: panelPos.top,
          left: panelPos.left,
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
          <button onClick={nextStep}>Next</button>
          <button onClick={stopGuide} className="guide-stop">Stop</button>
        </div>
      </aside>
    </div>
  );
}
