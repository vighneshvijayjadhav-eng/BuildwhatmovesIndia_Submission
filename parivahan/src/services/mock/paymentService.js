export function calculateFee() {
  return {
    licenceRenewalFee: 400,
    smartCardCharge: 50,
    total: 450,
    currency: 'INR',
    symbol: 'Rs.',
  };
}

export function processPayment(applicationId, method = 'UPI') {
  const txId = `PARIWAHAN-PAY-${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    success: true,
    transactionId: txId,
    applicationId,
    method,
    amount: 450,
    timestamp: new Date().toISOString(),
  };
}

export function detectDuplicatePayment(applicationId) {
  return {
    duplicate: true,
    existingRef: 'PARIWAHAN-PAY-1928',
    duplicateAmount: 450,
    applicationId,
    refundStatus: 'under-review',
    expectedResolution: 'Within 3-5 working days',
  };
}

export function getPaymentStatus(applicationId) {
  return {
    applicationId,
    status: 'completed',
    lastUpdated: new Date().toISOString(),
  };
}
