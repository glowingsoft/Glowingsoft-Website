import React, { useEffect, useRef, useState } from 'react';
import SuccessModal from './SuccessModal';

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_PUBLIC_RECAPTCHA_SITE_KEY as string | undefined;
const RECAPTCHA_ENTERPRISE_SRC = 'https://www.google.com/recaptcha/enterprise.js?render=explicit';

// Global injected by enterprise.js — not covered by any published types package.
declare global {
  interface Window {
    grecaptcha?: {
      enterprise: {
        ready: (callback: () => void) => void;
        render: (
          container: HTMLElement,
          options: { sitekey: string; action?: string; callback?: (token: string) => void; 'expired-callback'?: () => void }
        ) => string;
        reset: (widgetId?: string) => void;
      };
    };
  }
}

let recaptchaScriptPromise: Promise<void> | null = null;
const loadRecaptchaEnterpriseScript = (): Promise<void> => {
  if (recaptchaScriptPromise) return recaptchaScriptPromise;
  recaptchaScriptPromise = new Promise((resolve, reject) => {
    const POLL_MS = 100;
    const TIMEOUT_MS = 15_000;
    const startedAt = Date.now();
    const waitForReady = () => {
      if (window.grecaptcha?.enterprise) {
        window.grecaptcha.enterprise.ready(() => resolve());
        return;
      }
      if (Date.now() - startedAt > TIMEOUT_MS) {
        reject(new Error('Timed out waiting for reCAPTCHA Enterprise to become ready'));
        return;
      }
      setTimeout(waitForReady, POLL_MS);
    };

    if (document.querySelector(`script[src="${RECAPTCHA_ENTERPRISE_SRC}"]`)) {
      waitForReady();
      return;
    }
    const script = document.createElement('script');
    script.src = RECAPTCHA_ENTERPRISE_SRC;
    script.async = true;
    script.defer = true;
    script.onload = waitForReady;
    script.onerror = () => reject(new Error('Failed to load reCAPTCHA Enterprise script'));
    document.head.appendChild(script);
  });
  return recaptchaScriptPromise;
};

// ─── Service options ──────────────────────────────────────────────────────────

const SERVICE_OPTIONS = [
  'Financial & Banking Software',
  'Enterprise Software',
  'AI Business Automation',
  'Mobile App Development',
  'UI/UX Design',
  'Business Intelligence & Analytics',
  'Digital Transformation Consulting',
  'QA & Reliability Engineering',
  'SEO Marketing',
];

// ─── Types ────────────────────────────────────────────────────────────────────

type ContactFormVariant = 'full' | 'compact';

export interface ContactFormProps {
  /**
   * full    – first_name, last_name, email, phone, country, city, project + service checkboxes
   * compact – first_name, last_name, email, phone, message
   */
  variant?: ContactFormVariant;
  /** Label on the submit button. Defaults to "Submit" (full) / "Get Quote" (compact). */
  buttonLabel?: string;
  /** Label used by Glowingify to group this form's leads. */
  captureName?: string;
}

interface FormData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  project: string;
  message: string;
  services: string[];
}

type TextField = keyof Omit<FormData, 'services'>;
type FormErrors = Partial<Record<TextField, string>>;
type TouchedFields = Partial<Record<TextField, boolean>>;

const INITIAL: FormData = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  country: '',
  city: '',
  project: '',
  message: '',
  services: [],
};

// ─── Validation ───────────────────────────────────────────────────────────────

const validateField = (key: TextField, value: string): string => {
  const v = value.trim();

  switch (key) {
    case 'first_name':
    case 'last_name': {
      const label = key === 'first_name' ? 'First name' : 'Last name';
      if (!v) return `${label} is required.`;
      if (v.length < 2) return `${label} must be at least 2 characters.`;
      if (!/^[a-zA-Z\s\-']+$/.test(v)) return `${label} can only contain letters, spaces, or hyphens.`;
      return '';
    }

    case 'email':
      if (!v) return 'Email address is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Please enter a valid email address.';
      return '';

    case 'phone': {
      // strip formatting chars before counting digits
      const digits = value.replace(/[\s\-()+.]/g, '');
      if (!digits) return 'Phone number is required.';
      if (!/^\d{6,15}$/.test(digits)) return 'Enter a valid phone number (6–15 digits).';
      return '';
    }

    case 'country':
    case 'city': {
      const label = key === 'country' ? 'Country' : 'City';
      if (!v) return `${label} is required.`;
      if (v.length < 2) return `${label} must be at least 2 characters.`;
      if (!/^[a-zA-Z\s-]+$/.test(v)) return `Please enter a valid ${label.toLowerCase()} name.`;
      return '';
    }

    case 'project':
      if (!v) return 'Please describe your project.';
      if (v.length < 10) return 'Please provide at least 10 characters.';
      return '';

    case 'message':
      if (!v) return 'Message is required.';
      if (v.length < 10) return 'Message must be at least 10 characters.';
      return '';

    default:
      return '';
  }
};

const validateAll = (data: FormData, isFull: boolean): FormErrors => {
  const fields: TextField[] = ['first_name', 'last_name', 'email', 'phone'];
  if (isFull) fields.push('country', 'city', 'project');
  else fields.push('message');

  return fields.reduce<FormErrors>((acc, key) => {
    const error = validateField(key, data[key] as string);
    if (error) acc[key] = error;
    return acc;
  }, {});
};

// ─── Styling helpers ──────────────────────────────────────────────────────────

const fieldCls = (error?: string) =>
  `w-full rounded-md border px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 ${
    error
      ? 'border-red-400 bg-red-50 focus:ring-red-400'
      : 'border-gray-300 focus:ring-red-500'
  }`;

const Err: React.FC<{ msg?: string }> = ({ msg }) =>
  msg ? <p className="mt-1 text-xs text-red-500">{msg}</p> : null;

// ─── Component ────────────────────────────────────────────────────────────────

const ContactForm: React.FC<ContactFormProps> = ({ variant = 'compact', buttonLabel, captureName }) => {
  const isFull = variant === 'full';
  const label = buttonLabel ?? (isFull ? 'Submit' : 'Get Quote');
  const formCaptureName = captureName ?? (isFull ? 'contact-form' : 'quote-request-form');

  const [formData, setFormData] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<TouchedFields>({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState<string | undefined>();
  const [captchaLoading, setCaptchaLoading] = useState(true);
  const captchaContainerRef = useRef<HTMLDivElement>(null);
  const captchaWidgetId = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!isFull || !RECAPTCHA_SITE_KEY) return;

    let cancelled = false;
    loadRecaptchaEnterpriseScript()
      .then(() => {
        if (cancelled || !captchaContainerRef.current || !window.grecaptcha) return;
        captchaWidgetId.current = window.grecaptcha.enterprise.render(captchaContainerRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          action: 'CONTACT_FORM',
          callback: (token) => {
            setCaptchaToken(token);
            setCaptchaError(undefined);
          },
          'expired-callback': () => setCaptchaToken(null),
        });
        setCaptchaLoading(false);
      })
      .catch(() => {
        setCaptchaError('Could not load the verification widget — please refresh and try again.');
        setCaptchaLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isFull]);

  // Update a field value; re-validate immediately if field was already touched
  const set = (key: TextField) => (value: string) => {
    setFormData((p) => ({ ...p, [key]: value }));
    if (touched[key]) {
      const error = validateField(key, value);
      setErrors((p) => ({ ...p, [key]: error || undefined }));
    }
  };

  // Validate + mark touched when user leaves a field
  const handleBlur = (key: TextField) => {
    setTouched((p) => ({ ...p, [key]: true }));
    const error = validateField(key, formData[key] as string);
    setErrors((p) => ({ ...p, [key]: error || undefined }));
  };

  const handleServiceChange = (service: string, checked: boolean) =>
    setFormData((p) => ({
      ...p,
      services: checked ? [...p.services, service] : p.services.filter((s) => s !== service),
    }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields and mark everything as touched so every error shows
    const allErrors = validateAll(formData, isFull);
    setErrors(allErrors);

    const allTouched: TouchedFields = { first_name: true, last_name: true, email: true, phone: true };
    if (isFull) Object.assign(allTouched, { country: true, city: true, project: true });
    else allTouched.message = true;
    setTouched(allTouched);

    if (isFull && RECAPTCHA_SITE_KEY && !captchaToken) {
      setCaptchaError('Please verify you are not a robot.');
      return;
    }

    if (Object.keys(allErrors).length > 0) return;

    // Glowingify captures form data via data-glw-capture — just show success & reset
    setShowSuccessModal(true);
    setFormData(INITIAL);
    setErrors({});
    setTouched({});
    setCaptchaToken(null);
    setCaptchaError(undefined);
    window.grecaptcha?.enterprise.reset(captchaWidgetId.current);
  };

  return (
    <>
      <form data-glw-capture={formCaptureName} onSubmit={handleSubmit} className="space-y-4" noValidate>

        {/* First Name + Last Name */}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">First Name*</label>
            <input
              type="text"
              name="first_name"
              placeholder="Enter Your First Name"
              value={formData.first_name}
              onChange={(e) => set('first_name')(e.target.value)}
              onBlur={() => handleBlur('first_name')}
              className={fieldCls(errors.first_name)}
            />
            <Err msg={errors.first_name} />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Last Name*</label>
            <input
              type="text"
              name="last_name"
              placeholder="Enter Your Last Name"
              value={formData.last_name}
              onChange={(e) => set('last_name')(e.target.value)}
              onBlur={() => handleBlur('last_name')}
              className={fieldCls(errors.last_name)}
            />
            <Err msg={errors.last_name} />
          </div>
        </div>

        {/* Email + Phone */}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Email Address*</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email Address"
              value={formData.email}
              onChange={(e) => set('email')(e.target.value)}
              onBlur={() => handleBlur('email')}
              className={fieldCls(errors.email)}
            />
            <Err msg={errors.email} />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Phone Number*</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter Your Phone Number"
              value={formData.phone}
              onChange={(e) => set('phone')(e.target.value)}
              onBlur={() => handleBlur('phone')}
              className={fieldCls(errors.phone)}
            />
            <Err msg={errors.phone} />
          </div>
        </div>

        {/* Country + City — full variant only */}
        {isFull && (
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Country*</label>
              <input
                type="text"
                name="country"
                placeholder="Enter Country Name"
                value={formData.country}
                onChange={(e) => set('country')(e.target.value)}
                onBlur={() => handleBlur('country')}
                className={fieldCls(errors.country)}
              />
              <Err msg={errors.country} />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">City*</label>
              <input
                type="text"
                name="city"
                placeholder="Enter City Name"
                value={formData.city}
                onChange={(e) => set('city')(e.target.value)}
                onBlur={() => handleBlur('city')}
                className={fieldCls(errors.city)}
              />
              <Err msg={errors.city} />
            </div>
          </div>
        )}

        {/* Project / Message */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            {isFull ? 'Please Describe Your Project*' : 'Message*'}
          </label>
          <textarea
            name={isFull ? 'project' : 'message'}
            placeholder={isFull ? 'Enter Here...' : 'Tell us more about your project, budget and needs'}
            value={isFull ? formData.project : formData.message}
            onChange={(e) => set(isFull ? 'project' : 'message')(e.target.value)}
            onBlur={() => handleBlur(isFull ? 'project' : 'message')}
            className={`h-32 resize-none ${fieldCls(isFull ? errors.project : errors.message)}`}
          />
          <Err msg={isFull ? errors.project : errors.message} />
        </div>

        {/* Service checkboxes — full variant only */}
        {isFull && (
          <div className="!mb-3">
            <div className="flex flex-wrap items-start justify-start gap-4 sm:gap-5">
              {SERVICE_OPTIONS.map((service) => (
                <div key={service} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={service}
                    name="services"
                    checked={formData.services.includes(service)}
                    onChange={(e) => handleServiceChange(service, e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-primary checked:ring-primary focus:ring-primary"
                  />
                  <label htmlFor={service} className="sm:text-md cursor-pointer text-sm text-gray-700">
                    {service}
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {isFull && RECAPTCHA_SITE_KEY && (
          <div>
            <div className="relative h-[78px] w-[304px]">
              <div ref={captchaContainerRef} className={captchaLoading ? 'invisible' : undefined} />
              {captchaLoading && (
                <div className="absolute inset-0 flex items-center gap-2 rounded-md border border-gray-200 bg-gray-50 px-4 text-sm text-gray-500">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-500" />
                  Loading verification...
                </div>
              )}
            </div>
            <Err msg={captchaError} />
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="rounded-lg bg-red-600 px-8 py-2.5 font-medium text-white transition-colors duration-200 hover:bg-red-700"
        >
          {label}
        </button>
      </form>

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Request Sent Successfully!"
        message="Thank you for reaching out! Your request has been received and our team will get back to you shortly."
      />
    </>
  );
};

export default ContactForm;
