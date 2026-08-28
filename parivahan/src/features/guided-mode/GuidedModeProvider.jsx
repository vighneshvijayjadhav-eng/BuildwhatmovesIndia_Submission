import { createContext, useContext, useState, useCallback } from 'react';

const GuidedModeContext = createContext(null);

export function useGuidedMode() {
  const ctx = useContext(GuidedModeContext);
  if (!ctx) throw new Error('useGuidedMode must be inside GuidedModeProvider');
  return ctx;
}

export function GuidedModeProvider({ children }) {
  const [active, setActive] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const openPanel = useCallback(() => setPanelOpen(true), []);
  const closePanel = useCallback(() => setPanelOpen(false), []);

  const startTask = useCallback((taskId) => {
    setSelectedTask(taskId);
    setCurrentStepIndex(0);
    setActive(true);
    setPanelOpen(false);
  }, []);

  const stopGuide = useCallback(() => {
    setActive(false);
    setPanelOpen(false);
    // Don't clear selectedTask or currentStepIndex so we can resume
  }, []);

  const clearTask = useCallback(() => {
    setActive(false);
    setPanelOpen(false);
    setSelectedTask(null);
    setCurrentStepIndex(0);
  }, []);

  const resumeTask = useCallback(() => {
    setActive(true);
  }, []);

  const nextStep = useCallback(() => {
    setCurrentStepIndex((i) => i + 1);
  }, []);

  const prevStep = useCallback(() => {
    setCurrentStepIndex((i) => Math.max(0, i - 1));
  }, []);

  const goToStep = useCallback((index) => {
    setCurrentStepIndex(index);
  }, []);

  const value = {
    active,
    panelOpen,
    selectedTask,
    currentStepIndex,
    openPanel,
    closePanel,
    startTask,
    stopGuide,
    clearTask,
    resumeTask,
    nextStep,
    prevStep,
    goToStep,
  };

  return <GuidedModeContext.Provider value={value}>{children}</GuidedModeContext.Provider>;
}
