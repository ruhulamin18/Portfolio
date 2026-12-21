import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import PortfolioBackground from './PortfolioBackground';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const Contact = () => {
  const initialFormData = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const whatsappNumber = '8801572965932';
  const emailAddress = 'mdruhulaminridoy18@gmail.com';

  const validateForm = (data) => {
    const trimmed = {
      name: data.name.trim(),
      email: data.email.trim(),
      subject: data.subject.trim(),
      message: data.message.trim(),
    };
    const nextErrors = {};

    if (!trimmed.name) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!trimmed.email) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(trimmed.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!trimmed.subject) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!trimmed.message) {
      nextErrors.message = 'Please write your message.';
    }

    return { trimmed, nextErrors };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const { trimmed, nextErrors } = validateForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSending(true);
    setErrorMessage('');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        setSubmitStatus('config-error');
        setErrorMessage(
          'The contact form service is not configured right now. Please contact me directly via email or WhatsApp.'
        );
        setIsSubmitted(true);
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: trimmed.name,
          from_email: trimmed.email,
          subject: trimmed.subject,
          message: trimmed.message,
        },
        publicKey
      );

      setFormData(initialFormData);
      setErrors({});
      setSubmitStatus('success');
      setIsSubmitted(true);
    } catch {
      setSubmitStatus('network-error');
      setErrorMessage(
        "Sorry, your message couldn't be sent right now. Please check your internet connection and try again, or reach out directly via email or WhatsApp."
      );
      setIsSubmitted(true);
    } finally {
      setIsSending(false);
    }
  };

  const handleShowFormAgain = () => {
    setIsSubmitted(false);
    setSubmitStatus('');
    setErrorMessage('');
  };

  const handleSendAnotherMessage = () => {
    setFormData(initialFormData);
    setErrors({});
    handleShowFormAgain();
  };

  const handleContactViaEmail = () => {
    window.location.href = `mailto:${emailAddress}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="page-shell py-24 bg-slate-50 relative overflow-hidden dark:bg-slate-950"
    >
      <PortfolioBackground variant="contact" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-slate-950 dark:text-white">
              Let's Work <span className="text-cyan-500">Together.</span>
            </h2>

            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mb-10 max-w-md">
              I'm always open to discussing new opportunities,
              internships, project collaborations, and innovative ideas.
              Feel free to reach out and let's build something amazing together.
            </p>

            <div className="space-y-6">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="w-12 h-12 shrink-0 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300 dark:bg-white/10 dark:border-white/10 dark:text-green-400">
                  <FaWhatsapp size={22} />
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                    WhatsApp
                  </p>
                  <p className="text-slate-950 dark:text-white font-medium">
                    +880 1572-965932
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center gap-4 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="w-12 h-12 shrink-0 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-300 dark:bg-white/10 dark:border-white/10 dark:text-cyan-400">
                  <Mail size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                    Email
                  </p>
                  <p className="text-slate-950 dark:text-white font-medium break-all">
                    {emailAddress}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/md-ruhul-amin-r018"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="w-12 h-12 shrink-0 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all duration-300 dark:bg-white/10 dark:border-white/10 dark:text-sky-400">
                  <Linkedin size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                    LinkedIn
                  </p>
                  <p className="text-slate-950 dark:text-white font-medium break-all">
                    linkedin.com/in/md-ruhul-amin-r018
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/ruhulamin18"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="w-12 h-12 shrink-0 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-all duration-300 dark:bg-white/10 dark:border-white/10 dark:text-white dark:group-hover:bg-white dark:group-hover:text-slate-950">
                  <Github size={20} />
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                    GitHub
                  </p>
                  <p className="text-slate-950 dark:text-white font-medium">
                    github.com/ruhulamin18
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Side Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 sm:p-8 rounded-lg bg-white border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300 dark:bg-white/10 dark:border-white/10 dark:shadow-black/30 min-h-[520px]"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  noValidate
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                  onSubmit={handleSubmit}
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="text-[10px] font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300 ml-1"
                      >
                        Name
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your Name"
                        className={`w-full mt-2 px-4 py-3 rounded-lg bg-white border text-slate-950 focus:outline-none focus:ring-2 dark:bg-slate-950/70 dark:text-white ${
                          errors.name
                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/30'
                            : 'border-slate-300 focus:border-cyan-500 focus:ring-cyan-500/20 dark:border-white/10'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="text-[10px] font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300 ml-1"
                      >
                        Email
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="your@email.com"
                        className={`w-full mt-2 px-4 py-3 rounded-lg bg-white border text-slate-950 focus:outline-none focus:ring-2 dark:bg-slate-950/70 dark:text-white ${
                          errors.email
                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/30'
                            : 'border-slate-300 focus:border-cyan-500 focus:ring-cyan-500/20 dark:border-white/10'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="text-[10px] font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300 ml-1"
                    >
                      Subject
                    </label>

                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Project Inquiry"
                      className={`w-full mt-2 px-4 py-3 rounded-lg bg-white border text-slate-950 focus:outline-none focus:ring-2 dark:bg-slate-950/70 dark:text-white ${
                        errors.subject
                          ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/30'
                          : 'border-slate-300 focus:border-cyan-500 focus:ring-cyan-500/20 dark:border-white/10'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="text-[10px] font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300 ml-1"
                    >
                      Message
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      rows={5}
                      placeholder="Write your message..."
                      className={`w-full mt-2 px-4 py-3 rounded-lg bg-white border text-slate-950 focus:outline-none focus:ring-2 resize-none dark:bg-slate-950/70 dark:text-white ${
                        errors.message
                          ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/30'
                          : 'border-slate-300 focus:border-cyan-500 focus:ring-cyan-500/20 dark:border-white/10'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-4 bg-cyan-600 text-white rounded-lg font-medium hover:bg-cyan-500 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {isSending ? 'Sending...' : 'Send Message'}
                    <Send size={18} />
                  </button>
                </motion.form>
              ) : submitStatus === 'success' ? (
                <motion.div
                  key="success-panel"
                  role="status"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="min-h-[460px] h-full flex flex-col items-center justify-center text-center"
                >
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 shadow-lg shadow-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-300">
                    <CheckCircle2 size={42} />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
                    Message Sent Successfully!
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
                    Thank you for reaching out! Your message has been sent successfully.
                    I&apos;ll review your message and get back to you as soon as possible.
                  </p>

                  <button
                    type="button"
                    onClick={handleSendAnotherMessage}
                    className="mt-8 inline-flex items-center justify-center rounded-lg bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="error-panel"
                  role="alert"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="min-h-[460px] h-full flex flex-col items-center justify-center text-center"
                >
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-rose-500/15 text-rose-500 shadow-lg shadow-rose-500/20 dark:bg-rose-500/20 dark:text-rose-300">
                    <AlertCircle size={42} />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
                    {submitStatus === 'config-error'
                      ? 'Contact Service Unavailable'
                      : 'Message Failed to Send'}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {errorMessage}
                  </p>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={handleShowFormAgain}
                      className="inline-flex items-center justify-center rounded-lg bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      Try Again
                    </button>

                    <button
                      type="button"
                      onClick={handleContactViaEmail}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 dark:bg-transparent dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                    >
                      Contact via Email
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
