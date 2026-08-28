export const renewLicenceWorkflow = {
  id: 'renew-licence',
  title: 'Renew my driving licence',
  steps: [
    {
      id: 'verify-licence',
      target: '[data-guide-target="renew.licenceNumber"] input',
      instruction: 'Enter your current licence number',
      reason: 'Type your licence number. The system will auto-advance once you start typing.',
    },
    {
      id: 'verify-dob',
      target: '[data-guide-target="renew.dateOfBirth"] input',
      instruction: 'Enter your Date of Birth',
      reason: 'Required to securely fetch your mock record.',
    },
    {
      id: 'verify-next',
      target: '[data-guide-target="renew.verifyNext"]',
      instruction: 'Verify Licence',
      reason: 'Click here to submit your details and retrieve your record.',
    },
    {
      id: 'confirm-details',
      target: '[data-guide-target="renew.detailsNext"]',
      instruction: 'Review your details',
      reason: 'Check the information carefully. Click Next if your details look correct.',
    },
    {
      id: 'medical-check',
      target: '[data-guide-target="renew.medicalNext"]',
      instruction: 'Acknowledge Medical Requirement',
      reason: 'Your age requires a medical certificate. Click Next to acknowledge this.',
    },
    {
      id: 'upload-document',
      target: '[data-guide-target="renew.documentUpload"]',
      instruction: 'Upload a large Document',
      reason: 'Click to upload a real file. If it\'s larger than 500KB, you\'ll see our local compression engine in action.',
    },
    {
      id: 'compress-document',
      target: '[data-guide-target="renew.compressBtn"]',
      instruction: 'Compress File Automatically',
      reason: 'The file is too large (max 500 KB). Click here to let our engine compress it securely on your device.',
    },
    {
      id: 'upload-next',
      target: '[data-guide-target="renew.documentsNext"]',
      instruction: 'Continue to Payment',
      reason: 'The file is now perfectly sized. Click here to proceed.',
    },
    {
      id: 'review-payment',
      target: '[data-guide-target="renew.paymentNext"]',
      instruction: 'Pay Renewal Fee',
      reason: 'Click Pay Now to complete the mock transaction.',
    },
    {
      id: 'confirmation',
      target: '[data-guide-target="renew.confirmationNext"]',
      instruction: 'Application submitted',
      reason: 'Click to track your application on your dashboard.',
    },
  ],
};

export function getWorkflowById(id) {
  if (id === 'renew-licence') return renewLicenceWorkflow;
  return null;
}
