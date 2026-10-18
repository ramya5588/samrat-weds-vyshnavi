import React, { useState, useEffect } from 'react';
import { Gift, ShieldCheck, Menu, X } from 'lucide-react';
import { wedding } from '../config/wedding';

export default function Navbar({ onOpenRsvp, onOpenHost, onOpenGenerator, onOpenWishingWell }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 inset-x-0 z-40 transition-all duration-500 ${scrolled ? 'bg-kumkum-950/95 backdrop-blur-md border-b-2 border-gold-400 py-3 shadow-2xl' : 'bg-kumkum-950/90 backdrop-blur-md py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand Monogram: S & V */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border-2 border-gold-400 flex items-center justify-center bg-kumkum-900 text-gold-300 group-hover:border-gold-300 transition-colors shadow-lg">
            <span className="font-serif text-base font-bold">{wedding.couple.monogram}</span>
          </div>
          <div className="hidden sm:block">
            <span className="block text-sm font-serif tracking-widest text-gold-gradient font-bold">{wedding.couple.displayName.toUpperCase()}</span>
            <span className="block text-[9px] uppercase tracking-[0.25em] text-turmeric-400">Subha Kalyanam • 2026</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em] font-sans font-medium text-parchment-200">
          <a href="#story" className="hover:text-gold-300 transition-colors">Our Journey</a>
          <a href="#schedule" className="hover:text-gold-300 transition-colors">Rituals Schedule</a>
          <a href="#venue" className="hover:text-gold-300 transition-colors">Mandapam Location</a>
          <button onClick={onOpenWishingWell} className="hover:text-gold-300 transition-colors flex items-center gap-1.5 text-turmeric-400">
            <Gift className="w-3.5 h-3.5" /> Blessings
          </button>
        </nav>

        {/* Action CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenHost}
            className="text-xs text-gold-400/80 hover:text-gold-300 transition-colors p-2 rounded-full hover:bg-gold-500/10"
            title="RSVP responses saved on this device"
            aria-label="Open on-device RSVP responses"
          >
            <ShieldCheck className="w-5 h-5" />
          </button>
          
          <button
            onClick={onOpenGenerator}
            className="text-xs text-gold-300 hover:text-gold-200 border border-gold-400 px-3.5 py-1.5 rounded-full hover:bg-gold-500/10 transition-colors"
          >
            Generate Guest Pass
          </button>

          <button
            onClick={onOpenRsvp}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-turmeric-500 via-gold-500 to-kumkum-600 text-emerald-950 text-xs font-bold tracking-widest uppercase shadow-lg hover:scale-105 transition-all diya-glow"
          >
            RSVP Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-gold-300 hover:text-gold-200 focus:outline-none"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-kumkum-950/95 backdrop-blur-xl border-b-2 border-gold-400 px-6 py-6 space-y-4 text-center">
          <a href="#story" onClick={() => setMobileMenuOpen(false)} className="block text-sm uppercase tracking-widest text-parchment-100 py-2">Our Journey</a>
          <a href="#schedule" onClick={() => setMobileMenuOpen(false)} className="block text-sm uppercase tracking-widest text-parchment-100 py-2">Rituals Schedule</a>
          <a href="#venue" onClick={() => setMobileMenuOpen(false)} className="block text-sm uppercase tracking-widest text-parchment-100 py-2">Mandapam Location</a>
          <button onClick={() => { setMobileMenuOpen(false); onOpenWishingWell(); }} className="block w-full text-center text-sm uppercase tracking-widest text-turmeric-400 py-2">
            Blessings for the Couple
          </button>
          <div className="pt-4 border-t border-gold-400/20 flex flex-col gap-3">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenRsvp(); }}
              className="w-full py-3 rounded-full bg-gradient-to-r from-turmeric-500 to-gold-500 text-emerald-950 font-bold uppercase tracking-widest text-xs shadow-lg"
            >
              RSVP Now
            </button>
            <div className="flex justify-center gap-4 pt-2">
              <button onClick={() => { setMobileMenuOpen(false); onOpenGenerator(); }} className="text-xs text-gold-300 border border-gold-400 px-4 py-2 rounded-full">
                Custom Guest Pass
              </button>
              <button onClick={() => { setMobileMenuOpen(false); onOpenHost(); }} className="text-xs text-gold-400 p-2 border border-gold-400 rounded-full">
                <span className="sr-only">Open on-device RSVP responses</span>
                <ShieldCheck className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
