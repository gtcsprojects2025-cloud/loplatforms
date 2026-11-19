"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import LanguageSelector from "./languageSelector";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { commonCopy } from "@/lib/i18n/copy/common";

export default function NavBar() {
  const { locale } = useLocale();
  const copy = commonCopy[locale].nav;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only re-render when the threshold is actually crossed, and listen passively
    // so the scroll handler never blocks the compositor.
    let compressed = false;
    const handleScroll = () => {
      const next = window.scrollY > 20;
      if (next !== compressed) {
        compressed = next;
        setScrolled(next);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Stop the page behind the mobile menu from scrolling; close it on Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMenuOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isMenuOpen]);

  const services = [
    { label: copy.serviceAll, href: "/services" },
    { label: copy.serviceWebsiteDesign, href: "/website_design" },
    { label: copy.serviceWebApp, href: "/web_app_developement" },
    { label: copy.serviceMobileApp, href: "/mobile_app_developement" },
    { label: copy.serviceInfrastructure, href: "/IT_Infrastructure" },
    { label: copy.serviceGuide, href: "/web-application-development-company-in-nigeria" },
  ];

  return (
    <>
      <nav
        className={`fixed w-full z-[100] transition-all duration-500 ${
          scrolled ? 'bg-white shadow-lg py-4' : 'bg-white/95 backdrop-blur-md py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 flex items-center justify-center">
              <Image
                src="/logo.webp"
                alt="LO Platform Logo"
                width={48}
                height={48}
                loading="eager"
                className="transition-transform group-hover:rotate-12"
              />
            </div>
            <span className="text-xl sm:text-2xl font-black tracking-tighter text-slate-900">
              LO <span className="text-blue-600">PLATFORMS</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <Link
              href="/"
              className="nav-link text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              {copy.home}
            </Link>

            <Link
              href="/about"
              className="nav-link text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              {copy.about}
            </Link>

            {/* Services Dropdown */}
<div
  ref={dropdownRef}
  className="relative"
  onMouseEnter={() => setServicesOpen(true)}
  onMouseLeave={() => setServicesOpen(false)}
>
  <button
    type="button"
    aria-expanded={servicesOpen}
    aria-haspopup="true"
    className="nav-link flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors py-2"
  >
    {copy.services}
    <ChevronDown
      size={16}
      className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
    />
  </button>

  {/* Dropdown wrapper — padding creates the visual gap WITHOUT breaking hover */}
  <div
    className={`absolute top-full left-0 pt-3 w-72 z-50 transition-all duration-200 ${
      servicesOpen
        ? 'opacity-100 visible translate-y-0'
        : 'opacity-0 invisible -translate-y-1 pointer-events-none'
    }`}
  >
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 py-3">
      {services.map((service, i) => (
        <Link
          key={i}
          href={service.href}
          className="block px-6 py-3 text-sm hover:bg-slate-50 transition-colors text-slate-700 hover:text-blue-600"
        >
          {service.label}
        </Link>
      ))}
    </div>
  </div>
</div>

            {/* Blog — NEW */}
            <Link
              href="/blog"
              className="nav-link text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              {copy.blog}
            </Link>

            <Link
              href="/faq"
              className="nav-link text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              {copy.faq}
            </Link>

            <Link
              href="/contact"
              className="nav-link text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              {copy.contact}
            </Link>

            <LanguageSelector />
          </div>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="hidden lg:block bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-600/30 transition-all duration-300"
          >
            {copy.startProject}
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-slate-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={copy.toggleMenu}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

        {/* Mobile Menu — rendered outside <nav>: its backdrop-blur would otherwise clip this fixed panel to the nav's height */}
        {isMenuOpen && (
          <div className="lg:hidden fixed inset-0 bg-white z-[110] pt-24 pb-10 px-6 overflow-y-auto animate-menu-in">
            <div className="flex flex-col gap-6 text-lg font-medium">
              <Link href="/" onClick={() => setIsMenuOpen(false)}>
                {copy.home}
              </Link>
              <Link href="/about" onClick={() => setIsMenuOpen(false)}>
                {copy.aboutUs}
              </Link>

              {/* Mobile Services Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  aria-expanded={mobileServicesOpen}
                  className="flex items-center justify-between w-full text-left"
                >
                  {copy.services}
                  <ChevronDown
                    className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-4 ml-4 flex flex-col gap-4 border-l border-slate-200 pl-6">
                    {services.map((service, i) => (
                      <Link
                        key={i}
                        href={service.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="text-slate-600 hover:text-blue-600"
                      >
                        {service.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Blog — NEW */}
              <Link href="/blog" onClick={() => setIsMenuOpen(false)}>
                {copy.blog}
              </Link>

              <Link href="/faq" onClick={() => setIsMenuOpen(false)}>
                {copy.faq}
              </Link>
              <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                {copy.contact}
              </Link>

              <LanguageSelector variant="mobile" />

              <Link
                href="/contact"
                className="mt-6 bg-blue-600 text-white py-4 rounded-2xl text-center font-semibold"
                onClick={() => setIsMenuOpen(false)}
              >
                {copy.startProject}
              </Link>
            </div>
          </div>
        )}
    </>
  );
}