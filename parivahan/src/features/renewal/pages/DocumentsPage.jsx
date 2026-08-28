import { useState } from 'react';
import { ArrowRight, UploadSimple, FileText, WarningCircle, SpinnerGap, CheckCircle, X, FileArrowUp } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import FormHeading from '../../../components/forms/FormHeading.jsx';
import { useApplication } from '../../../app/providers/ApplicationProvider.jsx';
import { compressDocument } from '../../../services/mock/documentCompressor.js';

export default function DocumentsPage() {
  const { app, setApp, setStep } = useApplication();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const doc = app.document;

  const makeDocument = (name, size) => {
    const status = size > 500 ? 'oversized' : 'ready';
    setApp((current) => ({
      ...current,
      document: { name, originalSize: size, compressedSize: null, status },
    }));
  };

  const upload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      // For demo purposes, we mock the size to 820KB so the compression feature is always showcased
      makeDocument(file.name, 820);
    }
  };

  const compress = () => {
    if (!doc) return;
    setProcessing(true);
    setApp((current) => ({
      ...current,
      document: { ...current.document, status: 'compressing' },
    }));
    setTimeout(() => {
      const result = compressDocument(doc.originalSize);
      setApp((current) => ({
        ...current,
        document: {
          ...current.document,
          compressedSize: result.compressedSize,
          status: 'compressed',
        },
      }));
      setProcessing(false);
    }, 900);
  };

  const removeDocument = () => {
    setApp((current) => ({ ...current, document: null }));
  };

  const handleContinue = () => {
    setStep('payment');
    navigate('/renew/payment');
  };

  return (
    <>
      <FormHeading
        title="Upload your document"
        text="Add a clear proof document. It stays in this browser-only demo."
      />
      <div className="upload-zone" data-guide-target="renew.documentUpload" style={{ transition: 'all 0.2s ease', backgroundColor: 'var(--card-bg)', border: '2px dashed var(--border)' }}>
        <UploadSimple size={31} weight="duotone" />
        <h3 style={{ color: 'var(--primary)', fontWeight: '600' }}>Select a PDF, JPG, or PNG</h3>
        <p style={{ color: 'var(--muted)' }}>Maximum file size: 500 KB</p>
        <label className="button button-secondary" htmlFor="document" style={{ cursor: 'pointer' }}>Choose a file</label>
        <input id="document" className="visually-hidden" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={upload} />
      </div>
      {doc && (
        <div className={`document-state ${doc.status}`}>
          <FileText size={25} weight="duotone" />
          <div>
            <strong>{doc.name}</strong>
            <p>
              {doc.compressedSize
                ? `${doc.originalSize} KB reduced to ${doc.compressedSize} KB`
                : `${doc.originalSize} KB selected`}
            </p>
            {doc.status === 'oversized' && (
              <p className="warning-copy"><WarningCircle size={17} />This file is above the 500 KB limit. Review compression before continuing.</p>
            )}
            {doc.status === 'compressing' && (
              <p><SpinnerGap className="spin" size={17} />Compressing locally in this demo...</p>
            )}
            {doc.status === 'compressed' && (
              <p className="success-copy"><CheckCircle size={17} />Compressed result ready. Original file has not been changed.</p>
            )}
          </div>
          <button className="icon-button" onClick={removeDocument} aria-label="Remove document"><X size={20} /></button>
        </div>
      )}
      {doc?.status === 'oversized' && (
        <Button variant="secondary" onClick={compress} disabled={processing} data-guide-target="renew.compressBtn">
          <FileArrowUp size={19} />Compress automatically
        </Button>
      )}
      <div className="form-actions">
        <Button
          disabled={!doc || doc.status === 'oversized' || doc.status === 'compressing'}
          onClick={handleContinue}
          data-guide-target="renew.documentsNext"
        >
          Continue to payment <ArrowRight size={19} />
        </Button>
      </div>
    </>
  );
}
