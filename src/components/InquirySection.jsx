import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  X,
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { SERVICE_OPTIONS } from '../data/portfolioData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  service: 'Digital Marketing',
  message: '',
};

export default function InquirySection({ preselectedService }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const formRef = useRef(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    const selectedName = preselectedService?.name;
    if (
      preselectedService?.seq > 0 &&
      selectedName &&
      SERVICE_OPTIONS.includes(selectedName)
    ) {
      setForm((prev) => ({ ...prev, service: selectedName }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5500);
    return () => clearTimeout(timer);
  }, [toast]);

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => nameInputRef.current?.focus(), 450);
  }

  function validate() {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service) {
      nextErrors.service = 'Please choose a service.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a few details about your project (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    if (!supabase) {
      setToast({
        type: 'error',
        title: 'Supabase Not Configured',
        message: 'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        full_name: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        service: form.service,
        message: form.message.trim(),
      };

      const { error } = await supabase.from('inquiries').insert([payload]);
      if (error) throw error;

      setForm({
        ...INITIAL_FORM,
        service: form.service,
      });
      setErrors({});
      setToast({
        type: 'success',
        title: 'Inquiry Sent Successfully!',
        message: "Thanks for reaching out. Sagar will get back to you within 24 hours.",
      });
    } catch (err) {
      setToast({
        type: 'error',
        title: 'Could Not Submit Inquiry',
        message: err?.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  }

  return (
    <section id="contact" className="pt-6 pb-16 sm:pt-8 sm:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dark Rounded CTA Banner with Red Ambient Glow */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[28px] bg-[#0B0D12] px-6 sm:px-12 lg:px-16 py-10 sm:py-12 overflow-hidden shadow-2xl"
        >
          {/* Left & Right Red Ambient Glows matching 01.jpg */}
          <div
            className="absolute -left-16 -top-12 w-56 h-56 rounded-full bg-red-600/35 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -left-6 bottom-0 w-36 h-36 rounded-tr-full bg-gradient-to-tr from-red-600/45 to-transparent blur-xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -right-12 -bottom-14 w-64 h-64 rounded-full bg-red-600/35 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-red-500">
                LET&apos;S TALK
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Got a Project in Mind?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-lg">
                I&apos;m always open to new opportunities, growth campaigns, and exciting
                web projects. Let&apos;s create something amazing together!
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToForm}
              className="self-start md:self-center inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-red-600 text-white text-sm font-semibold hover:bg-red-500 shadow-lg shadow-red-600/30 transition-all duration-200 group shrink-0 cursor-pointer"
            >
              Contact Me
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        {/* Project Inquiry Form Card */}
        <motion.div
          ref={formRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 bg-white rounded-[28px] border border-slate-100 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.12)] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Form Intro Column */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider">
                  Project Inquiry
                </span>
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Tell Me About Your Brand
                </h3>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                  Fill out the brief with your goals and timeline. Whether you need a
                  high-converting website, social growth engine, or targeted ad strategy,
                  I&apos;ll reply with next steps.
                </p>
              </div>

              <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2.5 text-sm">
                <p className="font-bold text-slate-900">What happens next?</p>
                <p className="text-slate-500 text-xs leading-relaxed">
                  1. Your project inquiry is saved securely.
                  <br />
                  2. I review your brand goals within 24 hours.
                  <br />
                  3. We hop on a quick discovery call to map growth.
                </p>
              </div>
            </div>

            {/* Inquiry Form Inputs */}
            <form onSubmit={handleSubmit} noValidate className="lg:col-span-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="inquiry-full-name"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="inquiry-full-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="e.g. Aarav Mehta"
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.fullName
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-slate-200 focus:border-red-600 focus:ring-red-100'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-slate-200 focus:border-red-600 focus:ring-red-100'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Phone / WhatsApp (Optional) */}
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                  >
                    Phone / WhatsApp <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition-all"
                  />
                </div>

                {/* Service Interested In */}
                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                  >
                    Service Interested In <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="inquiry-service"
                    required
                    value={form.service}
                    onChange={(e) => handleChange('service', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                      errors.service
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-slate-200 focus:border-red-600 focus:ring-red-100'
                    }`}
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.service}
                    </p>
                  )}
                </div>
              </div>

              {/* Project Details / Message */}
              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                >
                  Project Details / Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about your brand, target audience, timeline, and goals..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all resize-y ${
                    errors.message
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-200 focus:border-red-600 focus:ring-red-100'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Your details are private and used only to respond to your inquiry.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-red-600 text-white text-sm font-semibold shadow-lg shadow-red-600/25 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Project Inquiry
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            role="status"
            aria-live="polite"
            className={`fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] rounded-2xl p-4 shadow-2xl border flex items-start gap-3 ${
              toast.type === 'success'
                ? 'bg-slate-950 text-white border-emerald-500/40'
                : 'bg-red-950 text-white border-red-500/50'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            )}
            <div className="flex-1 text-xs sm:text-sm">
              <p className="font-bold">{toast.title}</p>
              <p className="mt-0.5 text-slate-300 leading-relaxed">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
