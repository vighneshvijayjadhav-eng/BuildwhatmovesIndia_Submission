import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loadAppState, saveAppState } from '../../utils/storage.js';
import { createInitialApplication, createDemoApplication } from '../../data/mock/mockApplication.js';
import { canTransition } from '../../data/workflows/renewLicence.js';

const ApplicationContext = createContext(null);

export function useApplication() {
  const ctx = useContext(ApplicationContext);
  if (!ctx) throw new Error('useApplication must be inside ApplicationProvider');
  return ctx;
}

export function ApplicationProvider({ children }) {
  const [app, setApp] = useState(() => {
    const saved = loadAppState();
    if (saved) return { ...createInitialApplication(), ...saved };
    return createInitialApplication();
  });

  useEffect(() => { saveAppState(app); }, [app]);

  const setStep = useCallback((step) => {
    setApp((current) => {
      if (!canTransition(current.step, step)) return current;
      return {
        ...current,
        step,
        status: step === 'confirmation' ? 'Submitted' : 'In progress',
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const updateApp = useCallback((updates) => {
    setApp((current) => ({ ...current, ...updates, updatedAt: new Date().toISOString() }));
  }, []);

  const startRenewal = useCallback(() => {
    setApp((current) => ({
      ...current,
      step: 'verify',
      status: 'In progress',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const resetApplication = useCallback(() => {
    setApp(createInitialApplication());
  }, []);

  const useDemoDetails = useCallback(() => {
    const demo = createDemoApplication();
    setApp((current) => ({
      ...current,
      licenceNumber: demo.licenceNumber,
      dateOfBirth: demo.dateOfBirth,
      verified: demo.verified,
      medicalRequired: demo.medicalRequired,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const verifyLicence = useCallback((licenceNumber, dateOfBirth) => {
    const birthYear = Number(dateOfBirth.slice(0, 4));
    setApp((current) => ({
      ...current,
      licenceNumber,
      dateOfBirth,
      verified: true,
      medicalRequired: birthYear <= 1966,
      status: 'In progress',
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const submitDocument = useCallback((document) => {
    setApp((current) => ({ ...current, document, updatedAt: new Date().toISOString() }));
  }, []);

  const processPayment = useCallback((paymentStatus, refundStatus = 'not-needed') => {
    setApp((current) => ({
      ...current,
      paymentStatus,
      refundStatus,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const completeApplication = useCallback((referenceNumber) => {
    setApp((current) => ({
      ...current,
      step: 'confirmation',
      status: 'Submitted',
      referenceNumber: referenceNumber || current.id,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const value = {
    app, setApp, setStep, updateApp, startRenewal, resetApplication,
    useDemoDetails, verifyLicence, submitDocument, processPayment, completeApplication,
  };

  return <ApplicationContext.Provider value={value}>{children}</ApplicationContext.Provider>;
}
