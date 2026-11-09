"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import PageHeader from "../components/pageHeader";
import { Database, ArrowRight, ShieldCheck, Zap, Users, Award, Cloud } from 'lucide-react';
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { serviceDetailsCopy } from "@/lib/i18n/copy/serviceDetails";

const ITInfrastructure = () => {
  const { locale } = useLocale();
  const copy = serviceDetailsCopy[locale].infrastructure;

  const benefitIcons = [
    <ShieldCheck key="security" className="w-8 h-8" />,
    <Zap key="performance" className="w-8 h-8" />,
    <Cloud key="cloud" className="w-8 h-8" />,
    <Award key="future" className="w-8 h-8" />,
  ];

  const benefits = copy.benefits.map((benefit, i) => ({
    ...benefit,
    icon: benefitIcons[i],
  }));

  const faqs = copy.faqs;

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Modern Hero */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-20 bg-gradient-to-br from-slate-950 via-zinc-900 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#3b82f620_0%,transparent_50%)]" />
        
        <div className="max-w-5xl mx-auto px-6 text-center relative animate-hero-in">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-8">
            <Database className="w-5 h-5" />
            <span className="text-sm font-medium tracking-widest uppercase">{copy.heroBadge}</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight mb-6">
            {copy.heroTitle1}<br />{copy.heroTitle2}
          </h1>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
            {copy.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div className="reveal space-y-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center text-white">
                <Database className="w-11 h-11" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-slate-900">
                {copy.mainTitle1}<br />{copy.mainTitle2}
              </h2>
              
              <p className="text-lg text-slate-600 leading-relaxed">
                {copy.mainBody}
              </p>

              <Link 
                href="/contact"
                className="inline-flex items-center gap-3 bg-slate-900 hover:bg-blue-600 text-white px-8 py-4 rounded-2xl font-semibold hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 group"
              >
                {copy.mainCta}
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* High-Quality Image */}
            <div className="reveal">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[16/10] bg-slate-900">
                <img 
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85" 
                  alt="Modern Technical Infrastructure"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                <div className="absolute bottom-8 left-8 text-white">
                  <div className="uppercase text-blue-400 text-xs tracking-widest font-medium">{copy.imageEyebrow}</div>
                  <div className="text-2xl font-bold mt-1">{copy.imageTitle}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <h2 className="text-4xl font-bold tracking-tighter">{copy.benefitsTitle}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-white p-6 md:p-8 rounded-3xl border border-transparent hover:border-blue-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 reveal group">
                <div className="text-blue-600 mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <h2 className="text-4xl font-bold tracking-tighter">{copy.faqTitle}</h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-slate-100 rounded-3xl p-6 md:p-8 hover:border-blue-200 hover:shadow-lg transition-colors reveal">
                <h4 className="font-semibold text-lg text-slate-900 mb-3">{faq.question}</h4>
                <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-slate-900 to-zinc-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h3 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">
            {copy.finalTitle}
          </h3>
          <p className="text-slate-400 text-lg mb-10">
            {copy.finalDescription}
          </p>
          <Link 
            href="/contact"
            className="inline-flex items-center gap-3 bg-white text-slate-900 px-10 py-5 rounded-full font-semibold text-lg hover:bg-blue-600 hover:text-white hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            {copy.finalCta}
            <ArrowRight />
          </Link>
        </div>
      </section>

      </>
  );
};

export default ITInfrastructure;