export const applyLLWorkflow = {
  id: 'applyLL',
  title: 'Apply for Learner Licence',
  steps: [
    {
      target: '[data-guide-target="auth.aadhaar"]',
      instruction: 'Enter Aadhaar Number',
      reason: 'Your 12-digit Aadhaar number is required for identity verification.'
    },
    {
      target: '[data-guide-target="auth.sendOtp"]',
      instruction: 'Request OTP',
      reason: 'Click here to send an OTP to your registered mobile number.'
    },
    {
      target: '[data-guide-target="auth.otp"]',
      instruction: 'Enter OTP',
      reason: 'Type the 6-digit code received on your phone.'
    },
    {
      target: '[data-guide-target="auth.verify"]',
      instruction: 'Verify and Proceed',
      reason: 'Authenticate your identity and continue to the application.'
    },
    {
      target: '[data-guide-target="ll.state"]',
      instruction: 'Select your State',
      reason: 'We use this to find your nearest RTO.'
    },
    {
      target: '[data-guide-target="ll.rto"]',
      instruction: 'Choose your RTO',
      reason: 'Select the Regional Transport Office closest to your home.'
    },
    {
      target: '[data-guide-target="ll.firstName"]',
      instruction: 'Enter your First Name',
      reason: 'Must exactly match your Aadhaar or 10th marksheet.'
    },
    {
      target: '[data-guide-target="ll.lastName"]',
      instruction: 'Enter your Last Name',
      reason: 'Mandatory for official records.'
    },
    {
      target: '[data-guide-target="ll.dob"]',
      instruction: 'Enter Date of Birth',
      reason: 'You must be at least 18 years old for most vehicle classes.'
    },
    {
      target: '[data-guide-target="ll.fatherName"]',
      instruction: 'Enter Father\'s Name',
      reason: 'Required for official applicant records.'
    },
    {
      target: '[data-guide-target="ll.motherName"]',
      instruction: 'Enter Mother\'s Name',
      reason: 'Additional demographic record (optional but recommended).'
    },
    {
      target: '[data-guide-target="ll.identMark"]',
      instruction: 'Enter Identification Mark',
      reason: 'Visible mark for physical identification.'
    },
    {
      target: '[data-guide-target="ll.gender"]',
      instruction: 'Select your Gender',
      reason: 'Required for demographic records.'
    },
    {
      target: '[data-guide-target="ll.bloodGroup"]',
      instruction: 'Select Blood Group',
      reason: 'Critical information in case of road emergencies.'
    },
    {
      target: '[data-guide-target="ll.qualification"]',
      instruction: 'Select Qualification',
      reason: 'Minimum 8th pass is required for transport vehicles.'
    },
    {
      target: '[data-guide-target="ll.next1"]',
      instruction: 'Proceed to Address',
      reason: 'Click here to continue to the Address step.'
    },
    {
      target: '[data-guide-target="ll.permAddress"]',
      instruction: 'Enter Permanent Street Address',
      reason: 'Where you permanently reside.'
    },
    {
      target: '[data-guide-target="ll.permCity"]',
      instruction: 'Enter City / District',
      reason: 'Required for dispatching documents.'
    },
    {
      target: '[data-guide-target="ll.permPin"]',
      instruction: 'Enter Pincode',
      reason: '6-digit postal code.'
    },
    {
      target: '[data-guide-target="ll.presentAddressSection"]',
      instruction: 'Enter Present Address',
      reason: 'Type your current street address OR check the "Same as Permanent" box if it has not changed.'
    },
    {
      target: '[data-guide-target="ll.next2"]',
      instruction: 'Proceed to Medical & Vehicles',
      reason: 'Click here to continue.'
    },
    {
      target: '[data-guide-target="ll.vehicleClass"]',
      instruction: 'Select Vehicle Classes',
      reason: 'Choose which vehicles you want to learn to drive (e.g. LMV for Cars).'
    },
    {
      target: '[data-guide-target="ll.declaration"]',
      instruction: 'Agree to Medical Declaration',
      reason: 'You must declare you are physically fit under the Motor Vehicles Act.'
    },
    {
      target: '[data-guide-target="ll.next3"]',
      instruction: 'Proceed to Document Upload',
      reason: 'Click here to continue.'
    },
    {
      target: '[data-guide-target="ll.docAge"]',
      instruction: 'Upload Age Proof',
      reason: 'Click Upload. Our system will automatically compress the file.'
    },
    {
      target: '[data-guide-target="ll.docAddress"]',
      instruction: 'Upload Address Proof',
      reason: 'Click Upload to attach your Aadhaar or Voter ID.'
    },
    {
      target: '[data-guide-target="ll.docPhoto"]',
      instruction: 'Upload Photograph',
      reason: 'Attach a recent passport size photograph.'
    },
    {
      target: '[data-guide-target="ll.docSignature"]',
      instruction: 'Upload Signature',
      reason: 'Attach a scanned copy of your signature.'
    },
    {
      target: '[data-guide-target="ll.next4"]',
      instruction: 'Proceed to Payment',
      reason: 'Click here to review fees and pay.'
    },
    {
      target: '[data-guide-target="ll.paymentReview"]',
      instruction: 'Review Fees',
      reason: 'Verify the breakdown of charges.'
    },
    {
      target: '[data-guide-target="ll.paymentNext"]',
      instruction: 'Complete Application',
      reason: 'Click here to submit your mock payment.'
    }
  ]
};
