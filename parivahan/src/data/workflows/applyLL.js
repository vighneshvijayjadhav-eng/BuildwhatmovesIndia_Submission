export const applyLLWorkflow = {
  id: 'applyLL',
  title: 'Apply for Learner Licence',
  sections: [
    { id: 'state', title: 'State Selection' },
    { id: 'service', title: 'Service Selection' },
    { id: 'kyc', title: 'KYC Verification' },
    { id: 'demographics', title: 'Demographics' },
    { id: 'address', title: 'Address Details' },
    { id: 'medical', title: 'Medical & Vehicles' },
    { id: 'docs', title: 'Document Upload' },
    { id: 'payment', title: 'Payment' }
  ],
  steps: [
    // ── State Selection ──
    {
      section: 'state',
      target: '#state-select',
      instruction: 'Select your State',
      reason: 'Choose the State or Union Territory where you want to apply for your licence. This determines the RTO jurisdiction.'
    },
    {
      section: 'state',
      target: '#state-proceed-btn',
      instruction: 'Proceed',
      reason: 'Click Proceed after selecting your state to continue.'
    },
    // ── Service Selection ──
    {
      section: 'service',
      target: '#service-apply-ll',
      instruction: 'Select "Apply for Learner Licence"',
      reason: 'This is the service you need. Click here to begin the Learner Licence application.'
    },
    // ── KYC / eKYC ──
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
    },
    // ── Demographics ──
    {
      section: 'demographics',
      target: '[data-guide-target="ll.state"]',
      instruction: 'Confirm your State',
      reason: 'We use this to find your nearest RTO.'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.rto"]',
      instruction: 'Choose your RTO',
      reason: 'Select the Regional Transport Office closest to your home.'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.firstName"]',
      instruction: 'Enter your First Name',
      reason: 'Must exactly match your Aadhaar or 10th marksheet.'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.lastName"]',
      instruction: 'Enter your Last Name',
      reason: 'Mandatory for official records.'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.dob"]',
      instruction: 'Enter Date of Birth',
      reason: 'You must be at least 18 years old for most vehicle classes.'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.fatherName"]',
      instruction: 'Enter Father\'s Name',
      reason: 'Required for official applicant records.'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.motherName"]',
      instruction: 'Enter Mother\'s Name',
      reason: 'Additional demographic record (optional but recommended).'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.identMark"]',
      instruction: 'Enter Identification Mark',
      reason: 'Visible mark for physical identification.'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.gender"]',
      instruction: 'Select your Gender',
      reason: 'Required for demographic records.'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.bloodGroup"]',
      instruction: 'Select Blood Group',
      reason: 'Critical information in case of road emergencies.'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.qualification"]',
      instruction: 'Select Qualification',
      reason: 'Minimum 8th pass is required for transport vehicles.'
    },
    {
      section: 'demographics',
      target: '[data-guide-target="ll.next1"]',
      instruction: 'Proceed to Address',
      reason: 'Click here to continue to the Address step.'
    },
    // ── Address ──
    {
      section: 'address',
      target: '[data-guide-target="ll.permAddress"]',
      instruction: 'Enter Permanent Street Address',
      reason: 'Where you permanently reside.'
    },
    {
      section: 'address',
      target: '[data-guide-target="ll.permCity"]',
      instruction: 'Enter City / District',
      reason: 'Required for dispatching documents.'
    },
    {
      section: 'address',
      target: '[data-guide-target="ll.permPin"]',
      instruction: 'Enter Pincode',
      reason: '6-digit postal code.'
    },
    {
      section: 'address',
      target: '[data-guide-target="ll.presentAddressSection"]',
      instruction: 'Enter Present Address',
      reason: 'Type your current street address OR check the "Same as Permanent" box if it has not changed.'
    },
    {
      section: 'address',
      target: '[data-guide-target="ll.next2"]',
      instruction: 'Proceed to Medical & Vehicles',
      reason: 'Click here to continue.'
    },
    // ── Medical & Vehicles ──
    {
      section: 'medical',
      target: '[data-guide-target="ll.vehicleClass"]',
      instruction: 'Select Vehicle Classes',
      reason: 'Choose which vehicles you want to learn to drive (e.g. LMV for Cars).'
    },
    {
      section: 'medical',
      target: '[data-guide-target="ll.declaration"]',
      instruction: 'Agree to Medical Declaration',
      reason: 'You must declare you are physically fit under the Motor Vehicles Act.'
    },
    {
      section: 'medical',
      target: '[data-guide-target="ll.next3"]',
      instruction: 'Proceed to Document Upload',
      reason: 'Click here to continue.'
    },
    // ── Documents ──
    {
      section: 'docs',
      target: '[data-guide-target="ll.docAge"]',
      instruction: 'Upload Age Proof',
      reason: 'Click Upload. Our system will automatically compress the file.'
    },
    {
      section: 'docs',
      target: '[data-guide-target="ll.docAddress"]',
      instruction: 'Upload Address Proof',
      reason: 'Click Upload to attach your Aadhaar or Voter ID.'
    },
    {
      section: 'docs',
      target: '[data-guide-target="ll.docPhoto"]',
      instruction: 'Upload Photograph',
      reason: 'Attach a recent passport size photograph.'
    },
    {
      section: 'docs',
      target: '[data-guide-target="ll.docSignature"]',
      instruction: 'Upload Signature',
      reason: 'Attach a scanned copy of your signature.'
    },
    {
      section: 'docs',
      target: '[data-guide-target="ll.next4"]',
      instruction: 'Proceed to Payment',
      reason: 'Click here to review fees and pay.'
    },
    // ── Payment ──

    {
      section: 'payment',
      target: '[data-guide-target="ll.paymentNext"]',
      instruction: 'Complete Application',
      reason: 'Click here to submit your mock payment.'
    }
  ]
};
