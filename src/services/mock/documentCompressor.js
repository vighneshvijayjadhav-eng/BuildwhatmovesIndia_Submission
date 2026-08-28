export function compressDocument(originalSize) {
  const ratio = 0.54;
  const compressedSize = Math.min(438, Math.round(originalSize * ratio));
  return {
    originalSize,
    compressedSize,
    ratio,
    saved: originalSize - compressedSize,
    savedPercent: Math.round(((originalSize - compressedSize) / originalSize) * 100),
  };
}

export function validateDocument(file, maxSizeKB = 500) {
  const errors = [];
  const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
  
  if (!validTypes.includes(file.type)) {
    errors.push('File must be PDF, JPG, or PNG.');
  }
  
  const sizeKB = Math.max(1, Math.round(file.size / 1024));
  if (sizeKB > maxSizeKB * 2) {
    errors.push(`File is too large. Maximum allowed is ${maxSizeKB} KB.`);
  }
  
  return {
    valid: errors.length === 0,
    errors,
    sizeKB,
    oversized: sizeKB > maxSizeKB,
  };
}
