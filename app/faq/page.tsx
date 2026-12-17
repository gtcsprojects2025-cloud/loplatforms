"use client";

import React, { useState } from "react";
import Link from "next/link";
import PageHeader from "../components/pageHeader";
import { ChevronDown, MessageSquare } from 'lucide-react';
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { faqCopy } from "@/lib/i18n/copy/faq";

const Faq = () => {
  const { locale } = useLocale();
  const copy = faqCopy[locale];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = copy.items;

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <PageHeader title={copy.header.title} subtitle={copy.header.subtitle} />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-slate-900 mb-4">
              {copy.heading}
            </h2>
            <p className="text-slate-600 text-lg">
              {copy.subheading}
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-blue-200"
              >
                {/* aria-expanded / aria-controls tell screen readers whether this answer is open */}
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                  className="w-full px-5 md:px-8 py-5 md:py-6 text-left flex items-center justify-between group"
                >
                  <div className="flex items-start gap-4">
                    <MessageSquare className="text-blue-600 mt-1 flex-shrink-0" size={22} />
                    <h3 className="text-lg font-semibold text-slate-900 pr-4 md:pr-8">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`text-slate-400 transition-transform duration-300 flex-shrink-0 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    size={24}
                  />
                </button>

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  // Closed answers are hidden from screen readers
                  aria-hidden={openIndex !== index}
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96 pb-8" : "max-h-0"
                  }`}
                >
                  <p className="px-5 md:px-8 text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Still Have Questions */}
          <div className="mt-20 bg-slate-900 text-white rounded-3xl p-8 md:p-16 text-center">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tighter mb-4">
              {copy.still.title}
            </h3>
            <p className="text-slate-400 max-w-md mx-auto mb-8">
              {copy.still.description}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-white text-slate-900 px-10 py-4 rounded-full font-semibold hover:bg-blue-600 hover:text-white hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              {copy.still.button}
            </Link>
          </div>
        </div>
      </section>

    </>
  );
};

export default Faq;