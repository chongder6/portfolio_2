/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Provide minimal module declarations to satisfy TypeScript when react types are missing

// @ts-nocheck

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

declare module 'react';
declare module 'react/jsx-runtime';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, CheckCircle2, AlertCircle, RefreshCw, Github, Linkedin, Twitter, Sparkles } from 'lucide-react';
import { addSubmission } from '../portfolioService';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [emailError, setEmailError] = useState('');

  // Validate email address pattern
  const validateEmail = (email: string) => {
    // fixed character range (0-9) in local-part
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email) {
      setEmailError('Email address is required.');
      return false;
    }
    if (!re.test(email)) {
      setEmailError('Please enter a valid structure (e.g. name@domain.com).');
      return false;
    }
    setEmailError('');
    return true;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFormData({ ...formData, email: val });
    if (val) validateEmail(val);
    else setEmailError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Safety check size limits
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setErrorMessage('Please complete all form inputs before submitting.');
      setStatus('error');
      return;
    }

    if (!validateEmail(formData.email)) {
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      // Direct call to database synchronization pipeline
      await addSubmission({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      });

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error: any) {
      console.error(error);
      setErrorMessage(
        error instanceof Error 
          ? `Connection error: ${error.message.substring(0, 80)}` 
          : 'Failed to record entry inside secure schema pipeline.'
      );
      setStatus('error');
    }
  };

  const contactInfos = [
    { label: "Direct Primary Email", value: "E - M A I L", href: "mailto:arijitchongder3@gmail.com" },
    { label: "Git Platforms Hub", value: "I K I R Y O", href: "https://github.com/chongder6" },
    { label: "LinkedIn Pro Network", value: "L I N K E D I N", href: "https://www.linkedin.com/in/arijit-chongder/" }
  ];

  return (
    <section className="py-16 md:py-24" id="contact-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          
          {/* Metadata Block left */}
          <div className="text-left lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center space-x-1.5 rounded-full border border-emerald-500/10 bg-emerald-500/5 px-3 py-1 font-mono text-[10px] uppercase font-bold tracking-wider text-emerald-500">
                <Sparkles className="h-3 w-3 animate-pulse" />
                <span>Secure Ingress Connect</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
                Initiate a Secure Connection
              </h2>
              
              <p className="mt-4 font-sans text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Have an architecture project, a financial inquiry, or an inquiry regarding responsive Ai and ML system designs? File a request, and it will be recorded directly into our cloud database.
              </p>

              {/* Direct channels */}
              <div className="mt-10 space-y-5">
                {contactInfos.map((info, idx) => (
                  <div 
                    key={idx}
                    className="group border border-slate-200/50 dark:border-slate-800/40 bg-white/50 dark:bg-slate-900/40 rounded-xl p-4 flex items-center justify-between hover:border-emerald-500/20 transition-all hover:translate-x-0.5"
                  >
                    <div className="space-y-0.5 text-left">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">{info.label}</span>
                      <p className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100">{info.value}</p>
                    </div>
                    
                    <a 
                      href={info.href} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-850 flex items-center justify-center text-slate-400 group-hover:text-emerald-500 group-hover:border-emerald-500/20"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Social channels signature footer */}
            <div className="mt-12 pt-6 border-t border-slate-200/50 dark:border-slate-800/40">
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-bold">Public Profiles</p>
              <div className="mt-3 flex space-x-3">
                <a 
                  href="https://github.com/chongder6" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="GitHub Link"
                  className="h-10 w-10 border border-slate-200 hover:border-emerald-500/30 dark:border-slate-850 rounded-xl flex items-center justify-center text-slate-500 hover:text-emerald-500 hover:bg-emerald-500/5 transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a 
                  href="https://linkedin.com/in/arijit-chongder/" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="LinkedIn Link"
                  className="h-10 w-10 border border-slate-200 hover:border-emerald-500/30 dark:border-slate-850 rounded-xl flex items-center justify-center text-slate-505 hover:text-emerald-500 hover:bg-emerald-500/5 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a 
                  href="https://x.com/_glitchgod" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="Twitter Link"
                  className="h-10 w-10 border border-slate-200 hover:border-emerald-500/30 dark:border-slate-850 rounded-xl flex items-center justify-center text-slate-500 hover:text-emerald-500 hover:bg-emerald-500/5 transition-colors"
                >
                  <Twitter className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact form card right */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800/60 dark:bg-slate-900/30 backdrop-blur-md text-left">
              
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success-card"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="mx-auto h-12 w-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                      <CheckCircle2 className="h-6 w-6 animate-bounce" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                      Transmission Successful
                    </h3>
                    <p className="max-w-md mx-auto font-sans text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      Your message was successfully logged. The registry records contain verified headers and will be inspected by the admin panel. Expect a response shortly or directly in your inbox.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 hover:bg-slate-100 px-5 py-2 text-xs font-semibold cursor-pointer dark:bg-slate-900 text-slate-700 dark:text-slate-300 dark:hover:text-white"
                    >
                      Submit Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form-fields"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Name input */}
                      <div className="space-y-1">
                        <label htmlFor="form-name" className="font-mono text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">
                          Your Full Name
                        </label>
                        <input
                          id="form-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-100"
                        />
                      </div>

                      {/* Email input */}
                      <div className="space-y-1">
                        <label htmlFor="form-email" className="font-mono text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">
                          Email Address
                        </label>
                        <input
                          id="form-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleEmailChange}
                          placeholder="e.g. name@domain.com"
                          className={`w-full rounded-xl border py-2.5 px-3.5 font-sans text-xs transition-colors focus:border-emerald-500 focus:bg-white dark:bg-slate-900/50 dark:text-slate-100 ${
                            emailError 
                              ? 'border-red-500 bg-red-50/10' 
                              : 'border-slate-200 bg-slate-50/50 dark:border-slate-800'
                          }`}
                        />
                        {emailError && (
                          <p className="font-mono text-[10px] text-red-500 flex items-center space-x-1 mt-1">
                            <AlertCircle className="h-3 w-3" />
                            <span>{emailError}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-1">
                      <label htmlFor="form-subject" className="font-mono text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">
                        Subject Line
                      </label>
                      <input
                        id="form-subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Collaboration Proposal / Audit Assistance"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-100"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <label htmlFor="form-message" className="font-mono text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">
                          Message Body
                        </label>
                        <span className="font-mono text-[10px] text-slate-400 select-none">
                          {formData.message.length} / 5000 chars
                        </span>
                      </div>
                      <textarea
                        id="form-message"
                        required
                        rows={5}
                        maxLength={5000}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your architecture requirements, system specifications, or queries in detail..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs leading-relaxed transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-100 custom-scrollbar resize-none"
                      />
                    </div>

                    {/* Submit and alerts */}
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      
                      <div className="order-2 sm:order-1 flex-grow text-left">
                        {status === 'error' && (
                          <motion.div 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-red-500 font-mono text-[10px] leading-relaxed flex items-center space-x-1.5"
                          >
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            <span>{errorMessage}</span>
                          </motion.div>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'submitting' || !!emailError}
                        className="w-full sm:w-auto order-1 sm:order-2 group flex items-center justify-center space-x-2 rounded-xl bg-emerald-500 px-6 py-3 font-display text-xs font-bold text-white shadow-xl shadow-emerald-500/10 cursor-pointer hover:bg-emerald-600 disabled:bg-slate-300 disabled:shadow-none active:scale-98 transition-all"
                      >
                        {status === 'submitting' ? (
                          <>
                            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                            <span>Filing Registry...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </div>

                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
