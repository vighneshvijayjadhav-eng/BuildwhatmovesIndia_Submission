import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, ClipboardText, CheckCircle, Info, Timer, FileText, CreditCard, MapPin, Heartbeat, BookOpen, Car, IdentificationCard, House, PencilSimple, Globe, Plus, Phone, Printer, ArrowSquareOut } from '@phosphor-icons/react';
import PageIntro from '../../components/layout/PageIntro.jsx';
import Button from '../../components/ui/Button.jsx';
import { SERVICES } from '../../data/mock/mockServices.js';
import { useApplication } from '../../app/providers/ApplicationProvider.jsx';

const SERVICE_DETAILS = {
  'new-learner-licence': {
    icon: <BookOpen size={42} weight="duotone" />,
    requirements: ['Age 16+ for non-transport vehicles', 'Age 18+ for transport vehicles', 'Valid address proof', 'Passport-size photographs', 'Medical certificate (for transport)'],
    process: ['Fill application form', 'Upload documents', 'Pay fee (Rs.150–300)', 'Book learner test slot', 'Pass online LL test', 'Receive learner licence'],
    cta: 'Start learner licence',
    ctaAction: 'skeleton',
  },
  'new-driving-licence': {
    icon: <Car size={42} weight="duotone" />,
    requirements: ['Valid learner licence (30+ days old)', 'Age 18+', 'Pass driving test', 'Medical fitness certificate'],
    process: ['Apply with learner licence', 'Upload documents', 'Book driving test', 'Pass practical test', 'Pay fee', 'Receive driving licence'],
    cta: 'Start driving licence',
    ctaAction: 'skeleton',
  },
  'duplicate-licence': {
    icon: <IdentificationCard size={42} weight="duotone" />,
    requirements: ['FIR/police report for lost licence', 'Affidavit for damaged licence', 'Existing licence details (if available)', 'Address proof'],
    process: ['File police report (if lost)', 'Apply for duplicate', 'Upload FIR/affidavit', 'Pay fee (Rs.200)', 'Verification', 'Receive duplicate licence'],
    cta: 'Request duplicate',
    ctaAction: 'skeleton',
  },
  'change-address': {
    icon: <House size={42} weight="duotone" />,
    requirements: ['Current driving licence', 'New address proof', 'No pending cases or suspensions'],
    process: ['Apply for address change', 'Upload new address proof', 'Pay fee (Rs.200)', 'Document verification', 'Receive updated licence'],
    cta: 'Update address',
    ctaAction: 'skeleton',
  },
  'name-correction': {
    icon: <PencilSimple size={42} weight="duotone" />,
    requirements: ['Current driving licence', 'Legal name change document or gazette notification', 'Identity proof with corrected name'],
    process: ['Apply for name correction', 'Upload supporting documents', 'Pay fee (Rs.200)', 'Verification', 'Receive corrected licence'],
    cta: 'Correct name',
    ctaAction: 'skeleton',
  },
  'international-driving-permit': {
    icon: <Globe size={42} weight="duotone" />,
    requirements: ['Valid Indian driving licence', 'Passport copy', 'Visa copy (if applicable)', 'Passport-size photographs'],
    process: ['Apply for IDP', 'Upload documents', 'Pay fee (Rs.1000)', 'Verification', 'Receive IDP (valid 1 year)'],
    cta: 'Apply for IDP',
    ctaAction: 'skeleton',
  },
  'add-vehicle-class': {
    icon: <Plus size={42} weight="duotone" />,
    requirements: ['Valid driving licence', 'Medical certificate', 'Pass driving test for new class'],
    process: ['Apply for additional class', 'Upload documents', 'Book driving test', 'Pass test', 'Pay fee', 'Receive updated licence'],
    cta: 'Add vehicle class',
    ctaAction: 'skeleton',
  },
  'book-appointment': {
    icon: <Timer size={42} weight="duotone" />,
    requirements: ['Application reference number', 'Valid service request'],
    process: ['Select RTO/office', 'Choose available date/time', 'Confirm appointment', 'Receive confirmation SMS/email'],
    cta: 'Book appointment',
    ctaAction: 'skeleton',
  },
  'll-test-tutorial': {
    icon: <BookOpen size={42} weight="duotone" />,
    requirements: ['No prerequisites for tutorial'],
    process: ['Access tutorial modules', 'Study road signs and rules', 'Take practice quizzes', 'Track progress'],
    cta: 'Start tutorial',
    ctaAction: 'skeleton',
  },
  'online-ll-test': {
    icon: <FileText size={42} weight="duotone" />,
    requirements: ['Valid learner licence application', 'Fee payment completed'],
    process: ['Login with application ID', 'Take 20-question test', 'Pass with 60%+ score', 'Download result'],
    cta: 'Take mock test',
    ctaAction: 'skeleton',
  },
  'upload-documents': {
    icon: <FileText size={42} weight="duotone" />,
    requirements: ['Active application', 'Scanned documents (PDF/JPG/PNG)', 'Max 500 KB per file'],
    process: ['Select application', 'Upload required documents', 'Auto-compress if oversized', 'Verify uploads', 'Submit'],
    cta: 'Upload documents',
    ctaAction: 'skeleton',
  },
  'fee-payment': {
    icon: <CreditCard size={42} weight="duotone" />,
    requirements: ['Active application with fee due'],
    process: ['View fee breakdown', 'Select payment method (UPI/Card/NetBanking)', 'Complete payment', 'Download receipt'],
    cta: 'Pay fee',
    ctaAction: 'skeleton',
  },
  'check-payment-status': {
    icon: <Info size={42} weight="duotone" />,
    requirements: ['Payment reference number or application ID'],
    process: ['Enter reference', 'View payment status', 'Check refund status if applicable'],
    cta: 'Check status',
    ctaAction: 'skeleton',
  },
  'print-forms': {
    icon: <Printer size={42} weight="duotone" />,
    requirements: ['Active application or service selection'],
    process: ['Select form type', 'Preview form', 'Download/print PDF'],
    cta: 'Print forms',
    ctaAction: 'skeleton',
  },
  'dl-extract': {
    icon: <FileText size={42} weight="duotone" />,
    requirements: ['Valid driving licence number', 'Date of birth'],
    process: ['Enter licence details', 'Verify identity', 'Pay fee (Rs.100)', 'Download extract'],
    cta: 'Request extract',
    ctaAction: 'skeleton',
  },
  'mobile-number-update': {
    icon: <Phone size={42} weight="duotone" />,
    requirements: ['Current registered mobile number', 'New mobile number', 'OTP verification'],
    process: ['Enter current and new number', 'Verify with OTP', 'Confirm update', 'Receive confirmation'],
    cta: 'Update number',
    ctaAction: 'skeleton',
  },
  'service-withdrawal': {
    icon: <ArrowSquareOut size={42} weight="duotone" />,
    requirements: ['Active pending application', 'Reason for withdrawal'],
    process: ['Select application', 'Provide reason', 'Confirm withdrawal', 'Receive refund if applicable'],
    cta: 'Withdraw application',
    ctaAction: 'skeleton',
  },
  'find-authorised-doctor': {
    icon: <Heartbeat size={42} weight="duotone" />,
    requirements: ['Location/city name', 'Medical certification need (Form 1A)'],
    process: ['Enter city/location', 'View list of authorised doctors', 'Check availability', 'Book appointment'],
    cta: 'Find a doctor',
    ctaAction: 'skeleton',
  },
};

export default function ServicePreview() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { startRenewal } = useApplication();

  const service = SERVICES.find((s) => s.id === serviceId);
  const title = service?.title || serviceId?.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  const details = SERVICE_DETAILS[serviceId] || {
    icon: <ClipboardText size={42} weight="duotone" />,
    requirements: ['Valid driving licence', 'Identity proof', 'Address proof'],
    process: ['Apply online', 'Upload documents', 'Pay fee', 'Verification', 'Receive service'],
    cta: 'Start application',
    ctaAction: 'skeleton',
  };

  const handleCta = () => {
    if (service?.action === 'renew') {
      startRenewal();
      navigate('/renew');
    } else {
      // For skeleton services, show a coming-soon toast or navigate to renewal as fallback
      navigate('/renew');
    }
  };

  return (
    <PageIntro title={title} text={service?.description || 'Service preview for this concept build.'}>
      <div className="preview-page">
        {details.icon}
        <h2>{title}</h2>
        <p>This page explains the service and its likely requirements. The complete working workflow in this build is driving licence renewal.</p>

        <div style={{ margin: '28px 0' }}>
          <h3 style={{ margin: '0 0 14px', color: '#102a5e', fontSize: 18 }}>Requirements</h3>
          <div className="preview-requirements">
            {details.requirements.map((req) => (
              <span key={req}><CheckCircle size={14} weight="fill" style={{ marginRight: 6, color: '#169b62' }} />{req}</span>
            ))}
          </div>
        </div>

        <div style={{ margin: '28px 0' }}>
          <h3 style={{ margin: '0 0 14px', color: '#102a5e', fontSize: 18 }}>Typical process</h3>
          <div className="timeline" style={{ margin: 0 }}>
            {details.process.map((step, index) => (
              <div className="timeline-item" key={step} style={{ paddingBottom: 16 }}>
                <span>{index + 1}</span>
                <div><strong>{step}</strong></div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-actions" style={{ marginTop: 28 }}>
          <Button onClick={handleCta}>
            {details.cta} <ArrowRight size={19} />
          </Button>
          <Button variant="quiet" onClick={() => navigate('/services')}>
            Back to services
          </Button>
        </div>

        <div className="mock-payment-note" style={{ marginTop: 24 }}>
          <Info size={20} />
          <p>This is a skeleton preview. The full working workflow in this prototype is driving licence renewal.</p>
        </div>
      </div>
    </PageIntro>
  );
}
