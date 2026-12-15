import { useState } from 'react';
import { Send, AlertCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/format';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const initialData: FormData = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!data.fullName.trim()) e.fullName = 'Please enter your full name.';
    if (!data.email.trim()) {
      e.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!data.phone.trim()) {
      e.phone = 'Please enter your telephone number.';
    }
    if (!data.subject.trim()) e.subject = 'Please enter a subject.';
    if (!data.message.trim()) {
      e.message = 'Please enter your message.';
    } else if (data.message.trim().length < 10) {
      e.message = 'Your message should be at least 10 characters long.';
    }
    return e;
  };

  const update = (key: keyof FormData, value: string) => {
    setData((prev) => ({ ...prev, [key]: value }));
    if (touched[key]) {
      const newErrors = validate();
      setErrors((prev) => ({ ...prev, [key]: newErrors[key] }));
    }
  };

  const handleBlur = (key: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const newErrors = validate();
    setErrors((prev) => ({ ...prev, [key]: newErrors[key] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
    });

    if (Object.keys(newErrors).length === 0) {
      const message = `Hello, my name is ${data.fullName}.\n\nSubject: ${data.subject}\n\nMessage: ${data.message}\n\nYou can reach me at ${data.phone} or ${data.email}.`;
      const url = buildWhatsAppUrl(siteConfig.contact.whatsapp, message);
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const inputClass = (hasError?: string) =>
    `w-full rounded-md border px-3 py-2.5 text-sm text-forest-950 focus:outline-none focus:ring-1 ${
      hasError
        ? 'border-red-400 focus:border-red-400 focus:ring-red-400'
        : 'border-forest-900/20 focus:border-bronze-500 focus:ring-bronze-500'
    }`;

  const labelClass = 'mb-1.5 block text-sm font-medium text-forest-950';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="rounded-md border border-bronze-300 bg-bronze-50 p-4">
        <div className="flex gap-2">
          <AlertCircle className="h-5 w-5 shrink-0 text-bronze-600" />
          <p className="text-sm text-bronze-800">
            Submitting this form opens WhatsApp with your details pre-filled so
            you can send your enquiry directly to our team.
          </p>
        </div>
      </div>

      <div>
        <label htmlFor="contact-name" className={labelClass}>
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          value={data.fullName}
          onChange={(e) => update('fullName', e.target.value)}
          onBlur={() => handleBlur('fullName')}
          aria-invalid={!!errors.fullName}
          className={inputClass(errors.fullName)}
          placeholder="Jane Doe"
        />
        {errors.fullName && (
          <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={data.email}
            onChange={(e) => update('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={!!errors.email}
            className={inputClass(errors.email)}
            placeholder="jane@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            Telephone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={data.phone}
            onChange={(e) => update('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            aria-invalid={!!errors.phone}
            className={inputClass(errors.phone)}
            placeholder="+234 800 000 0000"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          Subject <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          value={data.subject}
          onChange={(e) => update('subject', e.target.value)}
          onBlur={() => handleBlur('subject')}
          aria-invalid={!!errors.subject}
          className={inputClass(errors.subject)}
          placeholder="Vehicle enquiry"
        />
        {errors.subject && (
          <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={data.message}
          onChange={(e) => update('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={!!errors.message}
          className={inputClass(errors.message)}
          placeholder="Tell us what you are looking for..."
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-md bg-forest-800 px-6 py-3 text-sm font-semibold text-ivory-100 transition-colors hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 focus-visible:ring-offset-2"
      >
        <Send className="h-4 w-4" />
        Send Enquiry
      </button>
    </form>
  );
}
