"use client";

import React, { useEffect } from "react";
import { 
  Target, 
  ShieldCheck, 
  Zap, 
  Users, 
  ArrowRight 
} from 'lucide-react';
import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { aboutCopy } from "@/lib/i18n/copy/about";

const About = () => {
  const { locale } = useLocale();
  const copy = aboutCopy[locale];

  const teamMeta = [
    { name: "John Olumutimi", role: "coo" as const, img: "/john_2.png" },
    { name: "Kennie Oyinloye", role: "cto" as const, img: "/Kennie.jpg" },
    { name: "Layo Obidike", role: "ceo" as const, img: "/layo.jpeg" },
  ];

  const team = teamMeta.map((member) => ({
    name: member.name,
    img: member.img,
    role: copy.leadership.roles[member.role],
    bio: copy.leadership.bios[member.role],
  }));

  const valueIcons = [
    <Target key="purpose" className="w-8 h-8" />,
    <ShieldCheck key="excellence" className="w-8 h-8" />,
    <Zap key="future" className="w-8 h-8" />,
    <Users key="people" className="w-8 h-8" />,
  ];

  const values = copy.values.items.map((item, i) => ({
    ...item,
    icon: valueIcons[i],
  }));

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section - Balanced Heading */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-20 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#3b82f620_0%,transparent_50%)]" />
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="max-w-3xl animate-hero-in">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full text-sm mb-6">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              EST. 2020
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold tracking-tighter leading-[1.1] mb-6">
              {copy.hero.titleLine1}<br />
              {copy.hero.titleLine2} <span className="text-blue-500">{copy.hero.titleHighlight}</span>
            </h1>
            
            <p className="text-base md:text-lg text-slate-400 max-w-lg">
              {copy.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Story Section - Better Balanced */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="reveal">
              <div className="uppercase text-blue-600 font-semibold tracking-widest text-sm mb-4">{copy.story.eyebrow}</div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-slate-900 leading-tight mb-8">
                {copy.story.titleLine1}<br />{copy.story.titleLine2}
              </h2>
              <div className="space-y-6 text-[17px] text-slate-600 leading-relaxed">
                {copy.story.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Stats Cards */}
            <div className="reveal grid grid-cols-2 gap-6">
              {copy.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-slate-100 rounded-3xl p-5 md:p-8 hover:bg-blue-50 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{stat.value}</div>
                  <p className="text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <div className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-3">{copy.values.eyebrow}</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">{copy.values.title}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <div 
                key={i} 
                className="bg-white p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group reveal"
              >
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team - Fixed Image Cropping */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <div className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-3">{copy.leadership.eyebrow}</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">{copy.leadership.title}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {team.map((member, i) => (
              <div 
                key={i} 
                className="group reveal bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-700"
              >
                {/* Improved Image Container */}
                <div className="h-80 bg-slate-200 overflow-hidden">
                  <img 
                    src={member.img} 
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                
                <div className="p-8">
                  <h4 className="text-xl font-bold text-slate-900">{member.name}</h4>
                  <p className="text-blue-600 font-medium mt-1">{member.role}</p>
                  <p className="text-slate-600 mt-5 leading-relaxed text-[15px]">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">
            {copy.cta.title}
          </h2>
          <p className="text-base md:text-lg text-slate-400 mb-10 max-w-md mx-auto">
            {copy.cta.description}
          </p>
          
          <Link 
            href="/contact"
            className="inline-flex items-center gap-3 bg-white text-slate-900 px-10 py-4 rounded-full font-semibold text-lg hover:bg-blue-600 hover:text-white hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
          >
            {copy.cta.button}
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      </>
  );
};

export default About;