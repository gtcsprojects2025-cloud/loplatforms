"use client";

import React, { useState } from "react";
import PageHeader from "../components/pageHeader";
import { 
  Mail, 
  MapPin, 
  Phone, 
  Clock, 
  Send, 
  CheckCircle2 
} from 'lucide-react';
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { contactCopy } from "@/lib/i18n/copy/contact";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_LINK,
  OFFICE_ADDRESS,
} from "@/lib/site";

const Contact = () => {
  const { locale } = useLocale();
  const copy = contactCopy[locale];
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organisation: '',
    subject: '',
    message: '',
    // Honeypot — hidden from people, filled in by spam bots (see the API route)
    website: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', organisation: '', subject: '', message: '', website: '' });
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error('Submission Error:', error);
      setFormStatus('error');
    }
  };

  const resetForm = () => setFormStatus('idle');

  return (
    <>
      <PageHeader title={copy.header.title} subtitle={copy.header.subtitle} />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            
            {/* Contact Information */}
            <div className="reveal">
              <div className="mb-12">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-slate-900 leading-tight mb-6">
                  {copy.intro.titleLine1} <span className="text-blue-600">{copy.intro.titleHighlight}</span> {copy.intro.titleLine2}
                </h2>
                <p className="text-lg text-slate-600">
                  {copy.intro.subtitle}
                </p>
              </div>

              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-widest text-slate-500 mb-1">{copy.labels.email}</p>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-base md:text-xl font-medium break-all hover:text-blue-600 transition-colors">
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-widest text-slate-500 mb-1">{copy.labels.phone}</p>
                    <a href={CONTACT_PHONE_LINK} className="text-base md:text-xl font-medium break-all hover:text-blue-600 transition-colors">
                      {CONTACT_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-widest text-slate-500 mb-1">{copy.labels.office}</p>
                    <address className="not-italic text-lg leading-tight">
                      {OFFICE_ADDRESS.street}<br />
                      {OFFICE_ADDRESS.city}, {OFFICE_ADDRESS.postalCode}, {OFFICE_ADDRESS.country}
                    </address>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-widest text-slate-500 mb-1">{copy.labels.hours}</p>
                    <p className="text-lg">{copy.labels.hoursValue}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="reveal">
              {formStatus === 'success' ? (
                <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 md:p-12 text-center h-full flex flex-col justify-center">
                  <CheckCircle2 size={70} className="mx-auto text-emerald-600 mb-6" />
                  <h3 className="text-3xl font-bold text-slate-900 mb-3">{copy.success.title}</h3>
                  <p className="text-slate-600 text-lg mb-8">
                    {copy.success.description}
                  </p>
                  <button 
                    onClick={resetForm}
                    className="mx-auto px-10 py-4 bg-slate-900 text-white rounded-full hover:bg-blue-600 transition-colors"
                  >
                    {copy.success.button}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="bg-white border border-slate-100 shadow-xl rounded-3xl p-6 md:p-12">
                  {/* Honeypot: invisible to people and screen readers, skipped by the keyboard.
                      Bots that fill in every field get silently ignored by the API. */}
                  <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Leave this field empty</label>
                    <input
                      id="contact-website"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 mb-2">{copy.form.fullName}</label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        maxLength={120}
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:border-blue-600 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-organisation" className="block text-sm font-medium text-slate-700 mb-2">{copy.form.organization}</label>
                      <input
                        id="contact-organisation"
                        type="text"
                        name="organisation"
                        autoComplete="organization"
                        maxLength={200}
                        value={formData.organisation}
                        onChange={handleChange}
                        className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:border-blue-600 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 mb-2">{copy.form.emailAddress}</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      maxLength={254}
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:border-blue-600 outline-none transition-all"
                    />
                  </div>

                  <div className="mt-6">
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700 mb-2">{copy.form.inquiry}</label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:border-blue-600 outline-none transition-all bg-white"
                    >
                      <option value="">{copy.form.inquiryPlaceholder}</option>
                      {copy.form.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 mb-2">{copy.form.message}</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      maxLength={5000}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-5 py-4 border border-slate-200 rounded-3xl focus:border-blue-600 outline-none transition-all resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="mt-10 w-full bg-slate-900 hover:bg-blue-600 text-white py-5 rounded-2xl font-semibold text-lg transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                  >
                    {formStatus === 'sending' ? copy.form.sending : copy.form.send}
                    <Send size={20} />
                  </button>

                  {formStatus === 'error' && (
                    <p role="alert" className="text-red-600 text-center mt-4">
                      {copy.form.error}{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default Contact;