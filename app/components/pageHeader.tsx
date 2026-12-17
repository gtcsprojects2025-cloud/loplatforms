"use client";

import React from "react";

// Dark banner at the top of the Contact and FAQ pages.
// (Props were typed as `any`; they are always plain text.)
type PageHeaderProps = {
  title: React.ReactNode;
  subtitle: React.ReactNode;
};

const PageHeader = ({ title, subtitle }: PageHeaderProps) => (
  <section className="pt-32 md:pt-44 pb-16 md:pb-20 bg-slate-950 relative overflow-hidden">
    <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay"></div>
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="flex items-center space-x-4 mb-6 reveal active">
        <div className="h-[2px] w-12 bg-blue-600"></div>
        <span className="text-blue-500 font-black uppercase tracking-[0.3em] text-xs">{subtitle}</span>
      </div>
      <h1 className="text-3xl md:text-4xl font-black text-white leading-none tracking-tighter uppercase reveal active">
        {title}<span className="text-blue-600">.</span>
      </h1>
    </div>
  </section>
);

export default PageHeader;
