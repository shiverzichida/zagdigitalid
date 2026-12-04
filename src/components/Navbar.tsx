import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';
import InstagramIcon from './icons/InstagramIcon';
import { COMPANY_INFO } from '../data/companyData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pathname, setPathname] = useState('');

  useEffect(() => {
    setPathname(window.location.pathname);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Layanan', href: '/#services' },
    { name: 'Portofolio', href: '/#portfolio' },
    { name: 'Toko SIPLah', href: '/product', activeMatch: '/product' },
    { name: 'Kalkulator', href: '/#calculator', badge: 'Interactive' },
    { name: 'Blog', href: '/blog', activeMatch: '/blog' },
    { name: 'FAQ', href: '/#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#080d1a]/85 backdrop-blur-lg border-b border-slate-800/80 shadow-lg shadow-black/25 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo with Official Instagram Identity */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-blue-500/25 border border-sky-400/40 group-hover:border-sky-300 transition-all">
              <img
                src="/zag-logo.jpg"
                alt="ZAG Digital Indonesia Logo"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-sky-300 transition-colors">
                  ZAG<span className="text-sky-400">.</span>DIGITAL
                </span>
                <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-blue-950 text-sky-300 border border-blue-800/60 font-mono">
                  ID
                </span>
              </div>
              <span className="text-[10px] text-slate-400 tracking-wider font-mono uppercase">
                Software & Systems
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 bg-slate-900/60 border border-slate-800/80 rounded-full px-3.5 py-1.5 shadow-inner">
            {navLinks.map((link) => {
              const isActive = Boolean(link.activeMatch && pathname.startsWith(link.activeMatch));
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-all flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? 'bg-blue-600/30 text-sky-200 border border-sky-400/40'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {link.name}
                  {link.badge && (
                    <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-blue-500/20 text-sky-300 border border-blue-500/30">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={COMPANY_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl text-slate-400 hover:text-pink-400 hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-700"
              title="Instagram @zagdigital.id"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Halo%20ZAG%20Digital,%20saya%20tertarik%20untuk%20konsultasi%20pengembangan%20sistem/website.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 hover:from-blue-500 hover:to-sky-400 shadow-md shadow-blue-500/25 hover:shadow-blue-500/40 transition-all active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Konsultasi Gratis</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-blue-500/10 text-sky-400 border border-blue-500/20"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#080d1a]/95 backdrop-blur-xl border-b border-slate-800 px-4 pt-4 pb-6 mt-3 animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = Boolean(link.activeMatch && pathname.startsWith(link.activeMatch));
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[44px] px-4 py-2.5 rounded-lg font-medium flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? 'bg-blue-950/80 text-sky-200 border border-sky-500/30'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.badge ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-sky-300 border border-blue-500/30">
                      {link.badge}
                    </span>
                  ) : (
                    <ArrowRight className="w-4 h-4 text-slate-500" />
                  )}
                </a>
              );
            })}

            <div className="pt-4 mt-2 border-t border-slate-800 flex flex-col gap-2">
              <a
                href={COMPANY_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg"
              >
                <InstagramIcon className="w-4 h-4 text-pink-400" />
                <span>Instagram {COMPANY_INFO.instagramHandle}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Halo%20ZAG%20Digital,%20saya%20ingin%20konsultasi%20proyek.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 text-white font-semibold text-sm shadow-lg shadow-blue-500/25"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat WhatsApp Kami</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
