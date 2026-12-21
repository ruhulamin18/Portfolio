import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronDown,
  ChevronRight,
  Facebook,
  Github,
  Link2,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import logo from '../assets/logo.png';

const emailAddress = 'mdruhulaminridoy18@gmail.com';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
  { label: 'Experience', href: '#experience' },
];

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/ruhulamin18',
    icon: Github,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/ruhulamin.ridoy018',
    icon: Facebook,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/md-ruhul-amin-r018',
    icon: Linkedin,
  },
  {
    label: 'Email',
    href: `mailto:${emailAddress}`,
    icon: Mail,
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/8801572965932',
    icon: FaWhatsapp,
  },
];

const Footer = () => {
  const [isLinksOpen, setIsLinksOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const year = new Date().getFullYear();

  const handleLinkClick = (e, href) => {
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
      setIsLinksOpen(false);
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#1E3A4F] bg-[#061525] text-[#E2E8F0]">
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_100%,rgba(6,182,212,0.12),transparent_45%),radial-gradient(ellipse_at_12%_0%,rgba(14,165,233,0.08),transparent_45%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 180"
        fill="none"
        className="pointer-events-none absolute bottom-0 right-0 h-28 w-auto opacity-30 sm:h-36"
      >
        <path
          d="M120 180C260 155 390 120 600 35"
          stroke="url(#footerWaveCyan)"
          strokeWidth="2"
        />
        <path
          d="M210 180C335 152 455 122 600 62"
          stroke="url(#footerWaveBlue)"
          strokeWidth="1.5"
        />
        <defs>
          <linearGradient id="footerWaveCyan" x1="120" y1="180" x2="600" y2="35" gradientUnits="userSpaceOnUse">
            <stop stopColor="#06B6D4" stopOpacity="0" />
            <stop offset="1" stopColor="#06B6D4" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="footerWaveBlue" x1="210" y1="180" x2="600" y2="62" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0EA5E9" stopOpacity="0" />
            <stop offset="1" stopColor="#0EA5E9" stopOpacity="0.7" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-[1.25fr_1fr_1fr] lg:gap-0">
          {/* Column 1: Profile & Social Links */}
          <div className="min-w-0 lg:pr-8">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="group inline-flex items-center gap-3.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-[#1E3A4F] bg-[#0A1D2E] p-1.5 transition-colors duration-200 group-hover:border-[#06B6D4]/70">
                <img
                  src={logo}
                  alt="Md. Ruhul Amin logo"
                  width="48"
                  height="48"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </span>

              <span aria-hidden="true" className="h-9 w-px bg-[#1E3A4F]" />

              <span className="text-[22px] font-bold tracking-tight text-[#E2E8F0] sm:text-2xl lg:text-[26px]">
                Md. Ruhul <span className="text-[#06B6D4]">Amin</span>
              </span>
            </a>

            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              Frontend Developer, CSE student, and machine learning enthusiast
              building responsive web experiences with React.js and modern UI
              tools.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
              {socialLinks.map(({ label, href, icon: Icon }) => {
                const isExternal = href.startsWith('http');
                return (
                  <a
                    key={label}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-[#1E3A4F] bg-[#0A1D2E] text-[#E2E8F0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#06B6D4] hover:bg-[#06B6D4]/15 hover:text-[#06B6D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links (Accordion on mobile, 2-col grid on md+) */}
          <nav
            aria-label="Footer navigation"
            className="min-w-0 border-y border-[#1E3A4F] py-3 md:border-y-0 md:py-0 lg:border-l lg:border-[#1E3A4F] lg:px-8"
          >
            {/* Mobile Accordion Trigger */}
            <button
              type="button"
              onClick={() => setIsLinksOpen((prev) => !prev)}
              aria-expanded={isLinksOpen}
              aria-controls="footer-quick-links-mobile"
              className="flex w-full items-center justify-between rounded-md py-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] md:hidden"
            >
              <span className="inline-flex items-center gap-2.5 text-base font-semibold text-[#E2E8F0]">
                <Link2 size={18} className="text-[#06B6D4]" aria-hidden="true" />
                Quick Links
              </span>
              <ChevronDown
                size={18}
                aria-hidden="true"
                className={`text-[#94A3B8] transition-transform duration-200 ${
                  isLinksOpen ? 'rotate-180 text-[#06B6D4]' : ''
                }`}
              />
            </button>

            {/* Mobile Collapsible Panel */}
            <AnimatePresence initial={false}>
              {isLinksOpen && (
                <motion.div
                  id="footer-quick-links-mobile"
                  initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: 'easeInOut' }}
                  className="overflow-hidden md:hidden"
                >
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 pb-2 pt-3">
                    {quickLinks.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={(e) => handleLinkClick(e, link.href)}
                          className="group inline-flex items-center gap-1.5 rounded-sm py-0.5 text-sm text-[#94A3B8] transition-colors duration-200 hover:text-[#06B6D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
                        >
                          <ChevronRight
                            size={14}
                            aria-hidden="true"
                            className="shrink-0 text-[#06B6D4] transition-transform duration-200 group-hover:translate-x-0.5"
                          />
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tablet & Desktop Heading + Links */}
            <div className="hidden md:block">
              <h2 className="mb-4 inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#E2E8F0]">
                <Link2 size={19} className="text-[#06B6D4]" aria-hidden="true" />
                Quick Links
              </h2>

              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="group inline-flex items-center gap-1.5 rounded-sm text-sm text-[#E2E8F0]/90 transition-colors duration-200 hover:text-[#06B6D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
                    >
                      <ChevronRight
                        size={14}
                        aria-hidden="true"
                        className="shrink-0 text-[#06B6D4] transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Column 3: Contact Call-to-Action */}
          <div className="min-w-0 md:col-span-2 md:flex md:items-center md:justify-between md:gap-6 md:border-t md:border-[#1E3A4F] md:pt-6 lg:col-span-1 lg:flex-col lg:items-start lg:justify-start lg:gap-0 lg:border-l lg:border-t-0 lg:border-[#1E3A4F] lg:pl-8 lg:pt-0">
            <div>
              <h2 className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#E2E8F0]">
                <Send size={18} className="text-[#06B6D4]" aria-hidden="true" />
                Have a project in mind?
              </h2>

              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#94A3B8]">
                Let&apos;s work together to turn your ideas into reality.
              </p>
            </div>

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#0EA5E9] px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-cyan-950/50 transition-all duration-200 hover:-translate-y-0.5 hover:from-cyan-400 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061525] md:mt-0 md:w-auto lg:mt-5"
            >
              <Send size={15} aria-hidden="true" />
              Send Message
              <ChevronRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-[#1E3A4F] bg-[#061525]/80">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6">
          <p className="text-center text-xs text-[#94A3B8] md:text-left sm:text-[13px]">
            &copy; {year}{' '}
            <span className="font-semibold text-[#06B6D4]">Md. Ruhul Amin</span>.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
