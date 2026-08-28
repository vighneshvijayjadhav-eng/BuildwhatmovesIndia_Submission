export const renewLicenceWorkflow = {
  id: 'renew-licence',
  title: 'Renew my driving licence',
  steps: [
    {
      id: 'verify-licence',
      target: '[data-guide-target="renew.licenceNumber"]',
      instruction: 'Enter your current licence number',
      reason: 'Use the number shown on your existing driving licence. This demo uses synthetic records only.',
      waitFor: 'licence-verified',
    },
    {
      id: 'confirm-details',
      target: '[data-guide-target="renew.detailsReview"]',
      instruction: 'Review your details',
      reason: 'Check the information carefully. You stay in control of any correction request.',
    },
    {
      id: 'medical-check',
      target: '[data-guide-target="renew.medicalRequirement"]',
      instruction: 'Check the medical requirement',
      reason: 'This mock decision is based on the date of birth you entered. It is not medical advice.',
    },
    {
      id: 'upload-document',
      target: '[data-guide-target="renew.documentUpload"]',
      instruction: 'Upload your document',
      reason: 'A JPG, PNG, or PDF under 500 KB works best. If it is too large, you can review a local compression result.',
    },
    {
      id: 'review-payment',
      target: '[data-guide-target="renew.paymentReview"]',
      instruction: 'Review before paying',
      reason: 'This is a mock payment. Check the fee breakdown before you continue.',
    },
    {
      id: 'confirmation',
      target: '[data-guide-target="renew.confirmation"]',
      instruction: 'Application submitted',
      reason: 'Your mock renewal journey is complete. Open application status to see the connected timeline.',
    },
  ],
};

export function getWorkflowById(id) {
  if (id === 'renew-licence') return renewLicenceWorkflow;
  return null;
}
