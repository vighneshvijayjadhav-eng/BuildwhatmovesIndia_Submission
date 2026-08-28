export const RENEWAL_STEPS = [
  ['verify', 'Verify licence'],
  ['details', 'Confirm details'],
  ['medical', 'Medical check'],
  ['documents', 'Documents'],
  ['payment', 'Payment'],
  ['confirmation', 'Submitted'],
];

export const STEP_ORDER = RENEWAL_STEPS.map(([key]) => key);

export function getStepIndex(step) {
  return STEP_ORDER.indexOf(step);
}

export function getStepLabel(step) {
  const found = RENEWAL_STEPS.find(([key]) => key === step);
  return found ? found[1] : step;
}

export function canTransition(currentStep, nextStep) {
  const currentIdx = getStepIndex(currentStep);
  const nextIdx = getStepIndex(nextStep);
  if (currentIdx === -1 || nextIdx === -1) return false;
  // Allow forward by 1, backward any, or confirmation from payment
  if (nextStep === 'confirmation' && currentStep === 'payment') return true;
  if (nextIdx === currentIdx + 1) return true;
  if (nextIdx <= currentIdx) return true;
  return false;
}

export function getNextStep(currentStep) {
  const idx = getStepIndex(currentStep);
  if (idx === -1 || idx >= STEP_ORDER.length - 1) return null;
  return STEP_ORDER[idx + 1];
}

export function getPreviousStep(currentStep) {
  const idx = getStepIndex(currentStep);
  if (idx <= 0) return null;
  return STEP_ORDER[idx - 1];
}
