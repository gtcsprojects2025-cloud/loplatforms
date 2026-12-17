"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { sendGAEvent } from "@/lib/analytics";
import {
  Monitor,
  Smartphone,
  Layers,
  Database,
  ArrowRight,
  Target,
  ShieldCheck,
  Zap,
  Quote,
  CheckCircle2,
  Users,
  TrendingUp,
  Globe,
  Briefcase,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import HeroSection from "./components/hero";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { homeCopy } from "@/lib/i18n/copy/home";

const HomePage = () => {
  const { locale } = useLocale();
  const copy = homeCopy[locale];

  // `href` makes each card open its service page. The cards already looked
  // clickable (pointer cursor + lift on hover) but clicking did nothing.
  const serviceMeta = [
    { icon: <Monitor className="w-7 h-7" />, gradient: "from-blue-500 to-indigo-600", href: "/website_design" },
    { icon: <Layers className="w-7 h-7" />, gradient: "from-purple-500 to-pink-600", href: "/web_app_development" },
    { icon: <Smartphone className="w-7 h-7" />, gradient: "from-emerald-500 to-teal-600", href: "/mobile_app_development" },
    { icon: <Database className="w-7 h-7" />, gradient: "from-rose-500 to-orange-600", href: "/IT_Infrastructure" },
  ];

  const services = copy.services.items.map((item, i) => ({
    ...item,
    ...serviceMeta[i],
  }));

  const portfolioImages = [
    "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  ];

  const portfolio = copy.portfolio.items.map((item, i) => ({
    ...item,
    img: portfolioImages[i],
  }));

  const testimonialImages = [
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&h=200&q=80",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80",
  ];

  const testimonials = copy.testimonials.items.map((item, i) => ({
    ...item,
    img: testimonialImages[i],
  }));

  const teamMeta = [
    { name: "John Olumutimi", role: "coo" as const, img: "/john_2.webp" },
    { name: "Kennie Oyinloye", role: "cto" as const, img: "/Kennie.webp" },
    { name: "Layo Obidike", role: "ceo" as const, img: "/layo.webp" },
  ];

  const team = teamMeta.map((member) => ({
    name: member.name,
    role: copy.team.roles[member.role],
    img: member.img,
  }));

  const statIcons = [
    <TrendingUp key="systems" className="w-5 h-5" />,
    <Zap key="uptime" className="w-5 h-5" />,
    <Globe key="users" className="w-5 h-5" />,
    <ShieldCheck key="audits" className="w-5 h-5" />,
  ];

  const stats = copy.stats.map((stat, i) => ({ ...stat, icon: statIcons[i] }));

  return (
    <div className="min-h-screen bg-white overflow-x-hidden text-black">
      <main>
        <HeroSection />

        {/* Stats Section */}
        <div className="py-16 bg-gradient-to-r from-slate-900 to-slate-800">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center fade-up">
                  <div className="flex justify-center mb-3 text-blue-400">{stat.icon}</div>
                  <div className="text-2xl md:text-4xl font-bold text-white">{stat.value}</div>
                  <div className="text-slate-400 text-sm font-medium mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <section className="py-20 md:py-28 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="fade-up">
                <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-2 mb-6">
                  <Target className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{copy.mission.eyebrow}</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter">
                  {copy.mission.titleLine}{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">{copy.mission.titleHighlight}</span>
                </h2>
                <p className="text-lg text-slate-600 mt-6 leading-relaxed">
                  {copy.mission.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {copy.mission.badges.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 bg-slate-50 rounded-full px-4 py-2 hover:bg-blue-50 hover:-translate-y-0.5 transition-all duration-300 cursor-default">
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="fade-up">
                <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center flex-shrink-0">
                      <Quote className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-slate-600 text-lg leading-relaxed italic">
                        {copy.mission.quote}
                      </p>
                      <div className="mt-6 flex items-center gap-3 pt-4 border-t border-slate-100">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
                          LO
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900">{copy.mission.quoteAuthor}</div>
                          <div className="text-sm text-blue-600">{copy.mission.quoteOrg}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 md:py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 fade-up">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">{copy.services.eyebrow}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">{copy.services.title}</h2>
              <p className="text-slate-600 max-w-2xl mx-auto mt-4">{copy.services.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, i) => (
                <Link
                  key={i}
                  href={service.href}
                  className="group block bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 fade-up"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-5 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{service.short}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, idx) => (
                      <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12 fade-up">
              
              <Link
              onClick={() =>
                sendGAEvent('event', 'button_click', {
                  value: 'All Services',
                })
              }
              href="/services" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all">
                {copy.services.exploreAll} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 fade-up">
              <div>
                <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
                  <Briefcase className="w-4 h-4" /> {copy.portfolio.eyebrow}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">{copy.portfolio.title}</h2>
              </div>
              {/* There is no dedicated /portfolio route yet — link to the contact page
                  instead of a 404 so interested visitors can start a project. */}
              <Link href="/contact" className="text-slate-600 font-medium hover:text-blue-600 transition-colors flex items-center gap-1">
                {copy.portfolio.viewAll} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolio.map((item, i) => (
                <div key={i} className="group fade-up">
                  <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        quality={60}
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6 bg-white">
                      <span className="text-blue-600 text-xs font-semibold uppercase tracking-wider">{item.category}</span>
                      <h3 className="text-xl font-bold text-slate-900 mt-2 mb-2 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-slate-50 via-white to-blue-50/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 fade-up">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2">
                <Users className="w-4 h-4" /> {copy.team.eyebrow}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">{copy.team.title}</h2>
              <p className="text-slate-600 max-w-2xl mx-auto mt-4">
                {copy.team.subtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
              {team.map((member, i) => (
                <div key={i} className="text-center fade-up group">
                  <div className="relative w-40 h-40 md:w-48 md:h-48 mx-auto rounded-full overflow-hidden shadow-lg group-hover:shadow-2xl group-hover:ring-blue-100 transition-all duration-500 ring-4 ring-white">
                    <Image
                      src={member.img}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 160px, 192px"
                      quality={70}
                      className="object-cover object-top group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mt-5">{member.name}</h3>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12 fade-up">
              <Link

              onClick={() =>
                  sendGAEvent('event', 'button_click', {
                    value: 'Meet the Team',
                  })
                }
                href="/about"
                className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-600 transition-all duration-300"
              >
                {copy.team.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-600/10" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16 fade-up">
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">{copy.testimonials.eyebrow}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">{copy.testimonials.title}</h2>
              <p className="text-slate-300 max-w-2xl mx-auto mt-4">{copy.testimonials.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, i) => (
                <div
                  key={i}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 hover:bg-white/15 hover:-translate-y-2 transition-all duration-500 fade-up border border-white/10"
                >
                  <Quote className="w-10 h-10 text-blue-400 mb-4" />
                  <p className="text-lg leading-relaxed mb-6">&ldquo;{testimonial.quote}&rdquo;</p>
                  <div className="flex items-center gap-4">
                    <Image
                      src={testimonial.img}
                      alt={testimonial.author}
                      width={48}
                      height={48}
                      sizes="48px"
                      quality={70}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-500/50"
                    />
                    <div>
                      <div className="font-bold text-white">{testimonial.author}</div>
                      <div className="text-blue-400 text-sm">{testimonial.org}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-[length:200%_auto] animate-gradient" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 opacity=%220.05%22%3E%3Cpath fill=%22white%22 d=%22M50 0L100 50L50 100L0 50Z%22/%3E%3C/svg%3E')] bg-repeat" />

          <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">{copy.cta.badge}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{copy.cta.title}</h2>
            <p className="text-base md:text-lg text-white/90 mb-10 max-w-2xl mx-auto">
              {copy.cta.description}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                onClick={() =>
                  sendGAEvent('event', 'button_click', {
                    value: 'Start a Conversation',
                  })
                }
                className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                {copy.cta.primary}
              </Link>
              {/* Pointed at /services before; the work itself is the portfolio section */}
              <Link
                href="/#portfolio"
                onClick={() =>
                  sendGAEvent('event', 'button_click', {
                    value: 'View Our Work',
                  })
                }
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                {copy.cta.secondary}
              </Link>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
};

export default HomePage;