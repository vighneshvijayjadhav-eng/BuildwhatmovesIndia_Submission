export const DEMO_LICENCE = 'MH12 2024 5001234';

export function createInitialApplication() {
  return {
    id: 'PARIWAHAN-26-7841',
    step: 'verify',
    verified: false,
    status: 'Not started',
    licenceNumber: '',
    dateOfBirth: '',
    name: 'Aarav Kulkarni',
    address: 'B-204, Vasant Vihar, Pune, Maharashtra 411038',
    licenceClasses: 'LMV',
    medicalRequired: false,
    document: null,
    paymentStatus: 'unpaid',
    refundStatus: 'not-needed',
    fee: 450,
    referenceNumber: null,
    createdAt: null,
    updatedAt: null,
  };
}

export function createDemoApplication() {
  return {
    ...createInitialApplication(),
    licenceNumber: DEMO_LICENCE,
    dateOfBirth: '1962-05-14',
    verified: true,
    medicalRequired: true,
  };
}
