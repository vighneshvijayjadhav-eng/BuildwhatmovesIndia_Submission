export const authEkycWorkflow = {
  id: 'auth_ekyc',
  title: 'eKYC Authentication',
  sections: [
    { id: 'kyc', title: 'KYC Verification' }
  ],
  steps: [
    {
      section: 'kyc',
      target: '[data-guide-target="auth.aadhaar"]',
      instruction: 'Enter Aadhaar Number',
      reason: 'Your 12-digit Aadhaar number is required for identity verification.'
    },
    {
      section: 'kyc',
      target: '[data-guide-target="auth.sendOtp"]',
      instruction: 'Request OTP',
      reason: 'Click here to send an OTP to your registered mobile number.'
    },
    {
      section: 'kyc',
      target: '[data-guide-target="auth.otp"]',
      instruction: 'Enter OTP',
      reason: 'Type the 6-digit code received on your phone.'
    },
    {
      section: 'kyc',
      target: '[data-guide-target="auth.verify"]',
      instruction: 'Verify and Proceed',
      reason: 'Authenticate your identity and continue to the application.'
    }
  ]
};
