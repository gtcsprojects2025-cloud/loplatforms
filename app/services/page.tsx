"use client";

import React from "react";
import Image from "next/image";
import Link from 'next/link';
import { 
  Monitor, 
  Smartphone, 
  Layers, 
  Database, 
  ArrowRight, 
  Sparkles 
} from 'lucide-react';

import { useLocale } from "@/lib/i18n/LocaleProvider";
import { servicesCopy } from "@/lib/i18n/copy/services";

const Services = () => {
  const { locale } = useLocale();
  const copy = servicesCopy[locale];

  const serviceMeta = [
    {
      route: "/website_design",
      icon: <Monitor className="w-10 h-10" />,
      // Local copies: remote Unsplash URLs cost ~1.6s on a cold optimizer hit
      image: "/images/service-website-design.webp",
    },
    {
      route: "/web_app_developement",
      icon: <Layers className="w-10 h-10" />,
      image: "/images/service-web-app.webp",
    },
    {
      route: "/mobile_app_developement",
      icon: <Smartphone className="w-10 h-10" />,
      image: "/images/service-mobile-app.webp",
    },
    {
      route: "/IT_Infrastructure",
      icon: <Database className="w-10 h-10" />,
      image: "/images/service-infrastructure.webp",
    },
  ];

  const services = copy.items.map((item, i) => ({
    ...item,
    ...serviceMeta[i],
  }));

  return (
    <>
     

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-20 bg-gradient-to-br from-slate-950 to-zinc-900 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center animate-hero-in">
          <div className="inline-flex items-center gap-2 bg-white/10 px-6 py-2.5 rounded-full mb-6">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm uppercase tracking-widest font-medium">{copy.hero.badge}</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight mb-6">
            {copy.hero.titleLine1}<br />{copy.hero.titleLine2}
          </h1>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
            {copy.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Services Grid - Modern Cards */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div 
                key={i}
                className="group bg-white border border-slate-100 rounded-3xl overflow-hidden hover:border-slate-200 hover:shadow-2xl transition-all duration-700 reveal"
              >
                {/* High Quality Image */}
                <div className="relative h-56 md:h-80 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
                    quality={60}
                    // The first card image is the LCP element on this page
                    priority={i === 0}
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-8 left-8 w-16 h-16 bg-white/95 backdrop-blur-md rounded-2xl flex items-center justify-center text-slate-900 shadow-lg">
                    {service.icon}
                  </div>
                </div>

                <div className="p-6 md:p-10">
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h2>
                  <p className="text-blue-600 font-medium mb-4">{service.short}</p>
                  <p className="text-slate-600 leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <Link 
                    href={service.route}
                    className="inline-flex items-center gap-3 text-slate-900 font-semibold group-hover:gap-4 transition-all"
                  >
                    {copy.explore} 
                    <ArrowRight className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <h2 className="text-4xl font-bold tracking-tighter mb-4">{copy.why.title}</h2>
            <p className="text-slate-600 max-w-md mx-auto">{copy.why.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {copy.why.items.map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl reveal">
                <div className="text-blue-600 text-4xl font-bold mb-4">0{i+1}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28 bg-slate-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">
            {copy.cta.title}
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            {copy.cta.description}
          </p>
          <Link 
            href="/contact"
            className="inline-flex items-center gap-4 bg-white text-slate-900 px-8 md:px-12 py-4 md:py-5 rounded-full font-semibold text-lg hover:bg-blue-600 hover:text-white hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            {copy.cta.button}
            <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

      </>
  );
};

export default Services;