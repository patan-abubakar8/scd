import { useState, useEffect, useRef } from 'react';
import { sendAppointmentEmail, type IAppointmentFormData } from '../../application/EmailService';

// ─── Types ────────────────────────────────────────────────────────────────────
type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface IFormState {
  name: string;
  phone: string;
  email: string;
  address: string;
}

interface IFormErrors {
  name?: string;
  phone?: string;
}

const INITIAL_FORM: IFormState = { name: '', phone: '', email: '', address: '' };

// ─── Validation ───────────────────────────────────────────────────────────────
const validateForm = (form: IFormState): IFormErrors => {
  const errors: IFormErrors = {};
  if (!form.name.trim()) errors.name = 'Name is required';
  if (!form.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit mobile number';
  }
  return errors;
};

// ─── Sub-components ───────────────────────────────────────────────────────────
const InputField = ({
  id,
  label,
  icon,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  optional = false,
}: {
  id: string;
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder: string;
  type?: string;
  optional?: boolean;
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <label
      htmlFor={id}
      style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: 6 }}
    >
      {label}
      {optional && (
        <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--color-text-secondary)', background: 'var(--color-border)', borderRadius: 4, padding: '1px 6px' }}>
          Optional
        </span>
      )}
    </label>
    <div style={{ position: 'relative' }}>
      <span
        style={{
          position: 'absolute',
          left: 14,
          top: '50%',
          transform: 'translateY(-50%)',
          color: error ? '#e53e3e' : '#b8972e',
          fontSize: 16,
          pointerEvents: 'none',
          display: 'flex',
        }}
      >
        {icon}
      </span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        style={{
          width: '100%',
          padding: '12px 14px 12px 44px',
          borderRadius: 6,
          border: `1.5px solid ${error ? '#feb2b2' : 'var(--color-input-border)'}`,
          fontSize: 14,
          color: 'var(--color-text-primary)',
          outline: 'none',
          background: error ? '#fff5f5' : 'var(--color-input-bg)',
          boxSizing: 'border-box',
          transition: 'border-color 0.2s',
        }}
        onFocus={(e) => {
          (e.target as HTMLInputElement).style.borderColor = error ? '#e53e3e' : '#b8972e';
          (e.target as HTMLInputElement).style.background = 'var(--color-card-bg)';
        }}
        onBlur={(e) => {
          (e.target as HTMLInputElement).style.borderColor = error ? '#feb2b2' : 'var(--color-input-border)';
          (e.target as HTMLInputElement).style.background = error ? '#fff5f5' : 'var(--color-input-bg)';
        }}
      />
    </div>
    {error && (
      <span style={{ fontSize: 12, color: '#e53e3e', display: 'flex', alignItems: 'center', gap: 4 }}>
        <span className="material-symbols-outlined text-[16px]" style={{ flexShrink: 0 }}>error</span> {error}
      </span>
    )}
  </div>
);

// ─── Main Modal ───────────────────────────────────────────────────────────────
export const AppointmentModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [form, setForm] = useState<IFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<IFormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const firstInputRef = useRef<HTMLInputElement>(null);

  // Focus first input when modal opens; reset when closed
  useEffect(() => {
    if (isOpen) {
      setForm(INITIAL_FORM);
      setErrors({});
      setStatus('idle');
      setTimeout(() => firstInputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Escape key closes modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const updateField = (field: keyof IFormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof IFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setStatus('submitting');
    const payload: IAppointmentFormData = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      ...(form.email.trim() && { email: form.email.trim() }),
      ...(form.address.trim() && { address: form.address.trim() }),
    };

    const result = await sendAppointmentEmail(payload);

    if (result.success) {
      setStatus('success');
    } else {
      setErrorMessage(result.error ?? 'Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.55)',
          backdropFilter: 'blur(4px)',
          zIndex: 999,
          animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Book Free Appointment"
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1000,
          width: 'min(92vw, 480px)',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'var(--color-modal-bg)',
          borderRadius: 8,
          boxShadow: '0 24px 80px rgba(0,0,0,0.22)',
          border: '1px solid var(--color-border)',
          animation: 'slideUp 0.25s cubic-bezier(.22,1,.36,1)',
        }}
      >
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #111 60%, #1e1e1e 100%)',
            padding: '24px 28px 20px',
            borderRadius: '8px 8px 0 0',
            position: 'relative',
          }}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '50%',
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = 'rgba(184,151,46,0.4)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)')}
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>

          <div style={{ color: '#b8972e', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
            Super Ceiling Decorations
          </div>
          <h2 style={{ color: '#fff', fontSize: 22, fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
            Book Free Appointment
          </h2>
          <p style={{ color: '#aaa', fontSize: 13, margin: '6px 0 0', lineHeight: 1.5 }}>
            Fill in your details and we'll get back to you soon.
          </p>
        </div>

        {/* Body */}
        <div style={{ padding: '28px' }}>
          {status === 'success' ? (
            // ─── Success state ───────────────────────────────────────────────
            <div style={{ textAlign: 'center', padding: '16px 0 8px' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  color: '#b8972e',
                }}
              >
                <span className="material-symbols-outlined text-[36px]">check_circle</span>
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--color-text-primary)', margin: '0 0 10px' }}>
                Request Sent!
              </h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: 14, lineHeight: 1.6, margin: '0 0 24px' }}>
                Thank you, <strong>{form.name}</strong>! We've received your appointment request and will contact you shortly.
              </p>
              <button
                onClick={onClose}
                style={{
                  background: 'var(--color-text-primary)',
                  color: 'var(--color-bg)',
                  border: 'none',
                  borderRadius: 6,
                  padding: '12px 32px',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = '#b8972e')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = 'var(--color-text-primary)')}
              >
                Close
              </button>
            </div>
          ) : (
            // ─── Form ────────────────────────────────────────────────────────
            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <InputField
                id="appt-name"
                label="Full Name"
                icon={<span className="material-symbols-outlined text-[18px]">person</span>}
                value={form.name}
                onChange={updateField('name')}
                error={errors.name}
                placeholder="e.g. Ravi Kumar"
              />
              <InputField
                id="appt-phone"
                label="Phone Number"
                icon={<span className="material-symbols-outlined text-[18px]">call</span>}
                value={form.phone}
                onChange={updateField('phone')}
                error={errors.phone}
                placeholder="10-digit mobile number"
                type="tel"
              />
              <InputField
                id="appt-email"
                label="Email"
                icon={<span className="material-symbols-outlined text-[18px]">mail</span>}
                value={form.email}
                onChange={updateField('email')}
                placeholder="your@email.com"
                type="email"
                optional
              />
              <InputField
                id="appt-address"
                label="Address / Location"
                icon={<span className="material-symbols-outlined text-[18px]">location_on</span>}
                value={form.address}
                onChange={updateField('address')}
                placeholder="Your home or project address"
                optional
              />

              {status === 'error' && (
                <div
                  style={{
                    background: '#fff5f5',
                    border: '1px solid #feb2b2',
                    borderRadius: 6,
                    padding: '10px 14px',
                    fontSize: 13,
                    color: '#c53030',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span className="material-symbols-outlined text-[18px]" style={{ flexShrink: 0 }}>error</span>
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                style={{
                  background: status === 'submitting' ? '#888' : 'var(--color-text-primary)',
                  color: 'var(--color-bg)',
                  border: 'none',
                  borderRadius: 6,
                  padding: '14px',
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: status === 'submitting' ? 'not-allowed' : 'pointer',
                  transition: 'background 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  marginTop: 4,
                }}
                onMouseEnter={(e) => {
                  if (status !== 'submitting')
                    (e.currentTarget as HTMLButtonElement).style.background = '#b8972e';
                }}
                onMouseLeave={(e) => {
                  if (status !== 'submitting')
                    (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-text-primary)';
                }}
              >
                {status === 'submitting' ? (
                  <>
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        border: '2px solid rgba(255,255,255,0.3)',
                        borderTopColor: '#fff',
                        borderRadius: '50%',
                        animation: 'spin 0.7s linear infinite',
                        display: 'inline-block',
                      }}
                    />
                    Sending…
                  </>
                ) : (
                  'Book Free Appointment →'
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translate(-50%, -44%) } to { opacity: 1; transform: translate(-50%, -50%) } }
        @keyframes spin { to { transform: rotate(360deg) } }
      `}</style>
    </>
  );
};
