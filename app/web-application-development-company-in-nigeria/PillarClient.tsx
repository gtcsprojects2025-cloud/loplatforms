// app/web-application-development-company-in-nigeria/PillarClient.tsx
'use client';

import Link from 'next/link';
import {
  CheckCircle,
  ArrowRight,
  Layers,
  Server,
  ShieldCheck,
  Clock,
  Users,
  LayoutDashboard,
  Wrench,
  Code2,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';

import TableOfContents from './TableOfContents';
import Section from './Section';
import PillarSchema from './PillarSchema';
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pillarCopy } from "@/lib/i18n/copy/pillar";

export default function PillarClient() {
  const { locale } = useLocale();
  const t = pillarCopy[locale];

  const buildIcons = [Users, LayoutDashboard, Wrench, Layers, TrendingUp, Clock, Layers, Code2];
  const buildItems = t.whatWeBuild.items.map((item, i) => ({
    ...item,
    icon: buildIcons[i],
  }));

  return (
    <div className="bg-white min-h-screen pt-20">
      <PillarSchema />

      {/* Hero */}
      <section className="relative bg-gray-900 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/75 to-black/90" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-32">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">{t.breadcrumbHome}</Link></li>
              <li>/</li>
              <li className="text-white">{t.breadcrumbCurrent}</li>
            </ol>
          </nav>

          <p className="inline-block px-4 py-1.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-300 text-xs font-medium tracking-widest uppercase mb-6">
            {t.badge}
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-6 max-w-4xl">
            {t.title}
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed mb-10">
            {t.intro}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-semibold transition-all duration-300"
            >
              {t.cta} <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#when-you-need-one"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold transition-all duration-300"
            >
              {t.readGuide}
            </a>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="prose prose-lg max-w-3xl text-gray-600 leading-relaxed space-y-6">
          <p>
            {t.introParagraphs[0]}
          </p>

          <p>
            {t.introParagraphs[1]}
          </p>

          <p className="text-gray-900 font-medium">
            {t.introParagraphs[2]}
          </p>
        </div>
      </section>

      {/* Main body: TOC + content */}
      <div className="max-w-6xl mx-auto px-6 pb-24 grid lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-3">
          <TableOfContents />
        </aside>

        <main className="lg:col-span-9 space-y-24">
          {/* ============ Section 1: When Does a Business Need One ============ */}
          <Section
            id="when-you-need-one"
            eyebrow={t.whenYouNeed.eyebrow}
            title={t.whenYouNeed.title}
            intro={t.whenYouNeed.intro}
          >
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-8">
              <ul className="space-y-3">
                {t.whenYouNeed.painPoints.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <span className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-red-50 border border-red-100 rounded-3xl p-8">
              <p className="text-gray-700 leading-relaxed mb-3">
                {t.whenYouNeed.callout}
              </p>
              <p className="text-gray-900 font-medium">
                {t.whenYouNeed.questionLead} <strong>{t.whenYouNeed.questionBold}</strong>
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                href="/blog/how-to-turn-an-idea-into-a-web-application-lagos-entrepreneurs"
                className="group flex items-center justify-between p-5 rounded-2xl border border-gray-200 hover:border-red-200 hover:bg-red-50/40 transition"
              >
                <span className="text-sm font-medium text-gray-800 group-hover:text-red-700">
                  {t.whenYouNeed.linkIdea}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-red-600 group-hover:translate-x-1 transition" />
              </Link>
              <Link
                href="/blog/how-long-does-it-take-to-develop-a-web-application"
                className="group flex items-center justify-between p-5 rounded-2xl border border-gray-200 hover:border-red-200 hover:bg-red-50/40 transition"
              >
                <span className="text-sm font-medium text-gray-800 group-hover:text-red-700">
                  {t.whenYouNeed.linkTimeline}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-red-600 group-hover:translate-x-1 transition" />
              </Link>
            </div>
          </Section>

          {/* ============ Section 2: Website vs Web Application ============ */}
          <Section
            id="website-vs-web-app"
            eyebrow={t.websiteVsApp.eyebrow}
            title={t.websiteVsApp.title}
            intro={t.websiteVsApp.intro}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-3xl p-8">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  {t.websiteVsApp.websiteLabel}
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {t.websiteVsApp.websiteDesc}
                </p>
                <ul className="space-y-2">
                  {t.websiteVsApp.websiteItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-red-50 border border-red-100 rounded-3xl p-8">
                <p className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-3">
                  {t.websiteVsApp.appLabel}
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {t.websiteVsApp.appDesc}
                </p>
                <ul className="space-y-2">
                  {t.websiteVsApp.appItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-gray-900 text-white rounded-3xl p-8 md:p-10">
              <p className="text-xl md:text-2xl font-medium leading-relaxed">
                {t.websiteVsApp.highlightLead} <span className="text-red-400">{t.websiteVsApp.highlightEmphasis}</span> {t.websiteVsApp.highlightEnd}
              </p>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {t.websiteVsApp.paragraph}
            </p>

            <div className="bg-amber-50 border border-amber-100 rounded-3xl p-6">
              <p className="text-gray-700 text-sm">
                {t.websiteVsApp.noteLead}{' '}
                <Link href="/blog/what-is-a-web-application-different-from-a-website" className="text-red-600 hover:underline font-semibold">
                  {t.websiteVsApp.noteLinkOne}
                </Link>
                {' '}{t.websiteVsApp.noteMiddle}{' '}
                <Link href="/blog/web-applications-vs-wordpress-lagos-nigeria" className="text-red-600 hover:underline font-semibold">
                  {t.websiteVsApp.noteLinkTwo}
                </Link>
                .
              </p>
            </div>
          </Section>

          {/* ============ Section 3: What We Build ============ */}
          <Section
            id="what-we-build"
            eyebrow={t.whatWeBuild.eyebrow}
            title={t.whatWeBuild.title}
            intro={t.whatWeBuild.intro}
          >
            <div className="grid md:grid-cols-2 gap-6">
              {buildItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm mb-4">
                      {item.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.items.map((it, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-gray-50 border border-gray-100 rounded-lg text-xs text-gray-600"
                        >
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>

          {/* ============ Section 4: Nigerian Market ============ */}
          <Section
            id="nigerian-market"
            eyebrow={t.nigerianMarket.eyebrow}
            title={t.nigerianMarket.title}
            intro={t.nigerianMarket.intro}
          >
            <p className="text-gray-600 leading-relaxed">
              {t.nigerianMarket.gsmaLead} <strong>{t.nigerianMarket.gsmaBold}</strong>
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {t.nigerianMarket.cards.map((item, i) => (
                <div
                  key={i}
                  className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-2xl bg-red-100 flex items-center justify-center mb-4">
                    <CheckCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* ============ Section 5: Performance ============ */}
          <Section
            id="performance"
            eyebrow={t.performance.eyebrow}
            title={t.performance.title}
            intro={t.performance.intro}
          >
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-8">
              <p className="font-medium text-gray-900 mb-4">{t.performance.listLead}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {t.performance.list.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2"></span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {t.performance.closingLead} <strong>{t.performance.closingBold}</strong>{t.performance.closingEnd}
            </p>
          </Section>
        </main>
      </div>
    </div>
  );
}