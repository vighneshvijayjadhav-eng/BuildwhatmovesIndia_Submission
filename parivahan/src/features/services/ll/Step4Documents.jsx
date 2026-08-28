import { useState } from 'react';
import Button from '../../../components/ui/Button.jsx';
import { ArrowLeft, UploadSimple, FilePdf, FileImage } from '@phosphor-icons/react';
import { compressDocument } from '../../../services/mock/documentCompressor.js';

export default function Step4Documents({ data, update, next, prev }) {
  const [uploads, setUploads] = useState({});

  const handleUpload = (e, docType) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Simulate real file size and compression
    const fileSizeKB = Math.round(file.size / 1024) || 1;
    
    // We mock the compression delay
    setTimeout(() => {
      const result = compressDocument(fileSizeKB);
      const newUploads = { ...uploads, [docType]: { ...result, name: file.name } };
      setUploads(newUploads);
      update({ documents: newUploads });
    }, 600);
  };

  const isComplete = uploads['age'] && uploads['address'] && uploads['photo'] && uploads['signature'];

  return (
    <form onSubmit={(e) => { e.preventDefault(); next(); }} className="form-section">
      <h3>4. Upload Documents</h3>
      <p className="form-note">Please upload the required proofs. Our system will automatically compress them to meet the 500KB requirement.</p>

      <div style={{ display: 'grid', gap: '20px', marginBottom: '32px' }}>
        {/* Age Proof */}
        <div style={{ padding: '24px', border: '2px dashed var(--border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)', transition: 'all 0.2s ease' }} data-guide-target="ll.docAge">
          <div>
            <h4 style={{ margin: '0 0 4px', color: 'var(--primary)', fontWeight: '600' }}>Age Proof *</h4>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)' }}>Birth Certificate, SSC Marksheet, or PAN Card</p>
          </div>
          {uploads['age'] && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--success-text)' }}>
              {uploads['age'].name.match(/\.(jpg|jpeg|png)$/i) ? <FileImage size={32} weight="duotone" /> : <FilePdf size={32} weight="duotone" />}
              <div style={{ fontSize: '12px' }}>
                <strong style={{ display: 'block', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text-main)' }}>{uploads['age'].name}</strong>
                Compressed from {uploads['age'].originalSize}KB to {uploads['age'].compressedSize}KB
              </div>
            </div>
          )}
          <div style={{ display: uploads['age'] ? 'none' : 'block' }}>
            <input type="file" id="age-upload" style={{ display: 'none' }} accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => handleUpload(e, 'age')} />
            <label htmlFor="age-upload" className="button button-secondary" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              <UploadSimple size={18} /> Choose File
            </label>
          </div>
        </div>

        {/* Address Proof */}
        <div style={{ padding: '24px', border: '2px dashed var(--border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)', transition: 'all 0.2s ease' }} data-guide-target="ll.docAddress">
          <div>
            <h4 style={{ margin: '0 0 4px', color: 'var(--primary)', fontWeight: '600' }}>Address Proof *</h4>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)' }}>Aadhaar, Passport, or Voter ID</p>
          </div>
          {uploads['address'] && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--success-text)' }}>
              {uploads['address'].name.match(/\.(jpg|jpeg|png)$/i) ? <FileImage size={32} weight="duotone" /> : <FilePdf size={32} weight="duotone" />}
              <div style={{ fontSize: '12px' }}>
                <strong style={{ display: 'block', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text-main)' }}>{uploads['address'].name}</strong>
                Compressed from {uploads['address'].originalSize}KB to {uploads['address'].compressedSize}KB
              </div>
            </div>
          )}
          <div style={{ display: uploads['address'] ? 'none' : 'block' }}>
            <input type="file" id="address-upload" style={{ display: 'none' }} accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => handleUpload(e, 'address')} />
            <label htmlFor="address-upload" className="button button-secondary" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              <UploadSimple size={18} /> Choose File
            </label>
          </div>
        </div>

        {/* Photo Proof */}
        <div style={{ padding: '24px', border: '2px dashed var(--border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)', transition: 'all 0.2s ease' }} data-guide-target="ll.docPhoto">
          <div>
            <h4 style={{ margin: '0 0 4px', color: 'var(--primary)', fontWeight: '600' }}>Passport Size Photograph *</h4>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)' }}>Recent color photo (White background)</p>
          </div>
          {uploads['photo'] && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--success-text)' }}>
              {uploads['photo'].name.match(/\.(jpg|jpeg|png)$/i) ? <FileImage size={32} weight="duotone" /> : <FilePdf size={32} weight="duotone" />}
              <div style={{ fontSize: '12px' }}>
                <strong style={{ display: 'block', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text-main)' }}>{uploads['photo'].name}</strong>
                Compressed from {uploads['photo'].originalSize}KB to {uploads['photo'].compressedSize}KB
              </div>
            </div>
          )}
          <div style={{ display: uploads['photo'] ? 'none' : 'block' }}>
            <input type="file" id="photo-upload" style={{ display: 'none' }} accept=".jpg,.jpeg,.png" onChange={(e) => handleUpload(e, 'photo')} />
            <label htmlFor="photo-upload" className="button button-secondary" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              <UploadSimple size={18} /> Choose File
            </label>
          </div>
        </div>

        {/* Signature Proof */}
        <div style={{ padding: '24px', border: '2px dashed var(--border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)', transition: 'all 0.2s ease' }} data-guide-target="ll.docSignature">
          <div>
            <h4 style={{ margin: '0 0 4px', color: 'var(--primary)', fontWeight: '600' }}>Scanned Signature *</h4>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)' }}>Clear signature on white paper</p>
          </div>
          {uploads['signature'] && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--success-text)' }}>
              {uploads['signature'].name.match(/\.(jpg|jpeg|png)$/i) ? <FileImage size={32} weight="duotone" /> : <FilePdf size={32} weight="duotone" />}
              <div style={{ fontSize: '12px' }}>
                <strong style={{ display: 'block', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text-main)' }}>{uploads['signature'].name}</strong>
                Compressed from {uploads['signature'].originalSize}KB to {uploads['signature'].compressedSize}KB
              </div>
            </div>
          )}
          <div style={{ display: uploads['signature'] ? 'none' : 'block' }}>
            <input type="file" id="signature-upload" style={{ display: 'none' }} accept=".jpg,.jpeg,.png" onChange={(e) => handleUpload(e, 'signature')} />
            <label htmlFor="signature-upload" className="button button-secondary" style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              <UploadSimple size={18} /> Choose File
            </label>
          </div>
        </div>
      </div>

      <div className="form-actions" style={{ justifyContent: 'space-between' }}>
        <Button type="button" variant="secondary" onClick={prev}><ArrowLeft size={18} /> Previous</Button>
        <Button type="submit" disabled={!isComplete} data-guide-target="ll.next4">Proceed to Payment</Button>
      </div>
    </form>
  );
}
