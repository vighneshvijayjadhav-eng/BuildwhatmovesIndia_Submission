import { useState } from 'react';
import Button from '../../../components/ui/Button.jsx';
import { ArrowLeft, UploadSimple, FilePdf } from '@phosphor-icons/react';
import { compressDocument } from '../../../services/mock/documentCompressor.js';

export default function Step4Documents({ data, update, next, prev }) {
  const [uploads, setUploads] = useState({});

  const handleUpload = (docType) => {
    // Mocking an upload delay and compression
    setTimeout(() => {
      const mockSize = Math.floor(Math.random() * (1200 - 600 + 1) + 600); // 600KB - 1.2MB
      const result = compressDocument(mockSize);
      
      const newUploads = { ...uploads, [docType]: result };
      setUploads(newUploads);
      update({ documents: newUploads });
    }, 600);
  };

  const isComplete = uploads['age'] && uploads['address'];

  return (
    <form onSubmit={(e) => { e.preventDefault(); next(); }} className="form-section">
      <h3>4. Upload Documents</h3>
      <p className="form-note">Please upload the required proofs. Our system will automatically compress them to meet the 500KB requirement.</p>

      <div style={{ display: 'grid', gap: '20px', marginBottom: '32px' }}>
        {/* Age Proof */}
        <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} data-guide-target="ll.docAge">
          <div>
            <h4 style={{ margin: '0 0 4px', color: 'var(--navy)' }}>Age Proof *</h4>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)' }}>Birth Certificate, SSC Marksheet, or PAN Card</p>
          </div>
          {uploads['age'] ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--success-text)' }}>
              <FilePdf size={24} />
              <div style={{ fontSize: '12px' }}>
                <strong>Uploaded</strong><br />
                Compressed from {uploads['age'].originalSize}KB to {uploads['age'].compressedSize}KB
              </div>
            </div>
          ) : (
            <Button type="button" variant="secondary" onClick={() => handleUpload('age')}><UploadSimple size={16} /> Upload</Button>
          )}
        </div>

        {/* Address Proof */}
        <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} data-guide-target="ll.docAddress">
          <div>
            <h4 style={{ margin: '0 0 4px', color: 'var(--navy)' }}>Address Proof *</h4>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)' }}>Aadhaar, Passport, or Voter ID</p>
          </div>
          {uploads['address'] ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--success-text)' }}>
              <FilePdf size={24} />
              <div style={{ fontSize: '12px' }}>
                <strong>Uploaded</strong><br />
                Compressed from {uploads['address'].originalSize}KB to {uploads['address'].compressedSize}KB
              </div>
            </div>
          ) : (
            <Button type="button" variant="secondary" onClick={() => handleUpload('address')}><UploadSimple size={16} /> Upload</Button>
          )}
        </div>
      </div>

      <div className="form-actions" style={{ justifyContent: 'space-between' }}>
        <Button type="button" variant="secondary" onClick={prev}><ArrowLeft size={18} /> Previous</Button>
        <Button type="submit" disabled={!isComplete} data-guide-target="ll.submit">Submit Application</Button>
      </div>
    </form>
  );
}
