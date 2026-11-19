"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { commonCopy } from "@/lib/i18n/copy/common";

const SOCIALS_ENABLED = false;

const Footer = () => {
  const { locale } = useLocale();
  const copy = commonCopy[locale].footer;

  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 mb-20">
          
          {/* Brand Section */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center">
                <Image
                  src="/logo.webp"
                  alt="LO Platform Logo"
                  width={60}
                  height={60}
                  className="brightness-125"
                />
              </div>
              <span className="text-2xl font-black tracking-tighter">
                LO <span className="text-blue-600">PLATFORMS</span>
              </span>
            </div>

            <p className="text-slate-400 max-w-md leading-relaxed">
              {copy.tagline}
            </p>

            {/* Social links disabled until the accounts exist — set SOCIALS_ENABLED to true and add the URLs */}
            {SOCIALS_ENABLED && (
              <div className="flex gap-6 text-slate-400">
                <a href="#" className="inline-block hover:text-white hover:-translate-y-0.5 transition-all duration-300">Twitter</a>
                <a href="#" className="inline-block hover:text-white hover:-translate-y-0.5 transition-all duration-300">LinkedIn</a>
                <a href="#" className="inline-block hover:text-white hover:-translate-y-0.5 transition-all duration-300">Instagram</a>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-semibold uppercase tracking-widest text-sm text-blue-500 mb-6">{copy.company}</h3>
            <ul className="space-y-4 text-slate-400">
              <li><Link href="/about" className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300">{copy.aboutUs}</Link></li>
              <li><Link href="/services" className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300">{copy.services}</Link></li>
              <li><Link href="/#portfolio" className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300">{copy.portfolio}</Link></li>
              <li><Link href="/faq" className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300">{copy.faq}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h3 className="font-semibold uppercase tracking-widest text-sm text-blue-500 mb-6">{copy.getInTouch}</h3>
            
            <div className="space-y-6 text-slate-400">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 mt-1 text-blue-500" />
                <div>
                  <p className="font-medium text-white">{copy.email}</p>
                  <a href="mailto:support@loplatforms.com" className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300">
                    support@loplatforms.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 mt-1 text-blue-500" />
                <div>
                  <p className="font-medium text-white">{copy.phone}</p>
                  <a href="tel:+2347011871220" className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300">
                    +234 701 187 1220
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 mt-1 text-blue-500" />
                <div>
                  <p className="font-medium text-white">{copy.office}</p>
                  <p className="leading-tight">
                    1551 Lycee Place, Ottawa,<br /> K1G4B5 Canada
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} LO Platforms. {copy.rights}</p>
          <p className="text-center md:text-right">
            {copy.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
