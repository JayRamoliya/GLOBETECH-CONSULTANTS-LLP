import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { SITE_BRAND } from '../data/siteContent';

interface InquiryModalProps {
  isOpen: boolean;
  defaultSubject?: string;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function InquiryModal({ isOpen, defaultSubject = '', onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubject(defaultSubject);
    setSubmitted(false);
    setErrors({});
  }, [defaultSubject, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please provide a valid business email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a brief summary of your requirements (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const resetAndClose = () => {
    setName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07172F]/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Top Accent Line */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#0869C8] to-[#36A82B]"
        />

        <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#36A82B] uppercase">
              {SITE_BRAND.companyName}
            </p>
            <h2
              id="inquiry-modal-title"
              className="mt-1 font-heading text-xl sm:text-2xl font-bold text-[#07172F]"
            >
              Get in Touch With Our Team
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close inquiry dialog"
            className="w-10 h-10 rounded-lg text-slate-500 hover:text-[#07172F] hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 sm:px-8 py-6">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#36A82B]/12 text-[#36A82B] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#07172F]">
                Inquiry Draft Recorded
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                Thank you, <span className="font-semibold text-[#07172F]">{name}</span>. This
                homepage prototype captures your inquiry details cleanly and is ready to be
                connected to your official corporate email or CRM endpoint.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-7 inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#0869C8] hover:bg-[#0654A3] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Return to Homepage
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-semibold text-[#07172F] mb-1.5">
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#07172F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0869C8]/30 focus:border-[#0869C8] ${
                      errors.name ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="inq-org" className="block text-xs font-semibold text-[#07172F] mb-1.5">
                    Organization
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company or institution"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#07172F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0869C8]/30 focus:border-[#0869C8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-email" className="block text-xs font-semibold text-[#07172F] mb-1.5">
                    Work Email <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#07172F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0869C8]/30 focus:border-[#0869C8] ${
                      errors.email ? 'border-rose-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-semibold text-[#07172F] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+XX XXX XXX XXXX"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#07172F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0869C8]/30 focus:border-[#0869C8]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-subject" className="block text-xs font-semibold text-[#07172F] mb-1.5">
                  Inquiry Topic
                </label>
                <input
                  id="inq-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project advisory, service scope, or general inquiry"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#07172F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0869C8]/30 focus:border-[#0869C8]"
                />
              </div>

              <div>
                <label htmlFor="inq-message" className="block text-xs font-semibold text-[#07172F] mb-1.5">
                  Project Requirements <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Briefly outline your project timeline, sector, and consulting goals..."
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#07172F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0869C8]/30 focus:border-[#0869C8] resize-none ${
                    errors.message ? 'border-rose-500' : 'border-slate-300'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#36A82B] hover:bg-[#2B8A22] text-white text-sm font-semibold tracking-wide transition-colors cursor-pointer shadow-sm"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
