import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/75 backdrop-blur-xl backdrop-saturate-150 border-b border-slate-200/70 shadow-[0_8px_32px_-12px_rgba(15,23,42,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Sagar Sarkar Home"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/85 border border-slate-200/80 shadow-sm font-extrabold text-xl tracking-tighter leading-none">
            <span className="text-red-600 transition-transform duration-200 group-hover:-translate-x-0.5">
              S
            </span>
            <span className="text-slate-950 -ml-0.5 transition-transform duration-200 group-hover:translate-x-0.5">
              S
            </span>
          </div>
          <div className="leading-tight">
            <span className="block text-sm sm:text-base font-bold text-slate-900">
              Sagar Sarkar
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              Growth &amp; Web Designer
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-700 hover:text-red-600 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="/resume.pdf"
            download="Sagar_Sarkar_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/80 border border-slate-200/90 text-slate-800 hover:border-red-600 hover:text-red-600 transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full text-xs font-semibold bg-red-600 text-white hover:bg-red-700 shadow-sm shadow-red-600/25 transition-all"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/80 border border-slate-200/90 text-slate-700 hover:text-red-600 hover:border-red-200 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden overflow-hidden bg-white/85 backdrop-blur-xl border-b border-slate-200/70"
            aria-label="Mobile navigation"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-red-50/80 hover:text-red-600 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 flex items-center gap-3">
                <a
                  href="/resume.pdf"
                  download="Sagar_Sarkar_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-white/90 border border-slate-200 text-slate-800 hover:border-red-600 hover:text-red-600"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Resume
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-full text-xs font-semibold bg-red-600 text-white hover:bg-red-700"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
