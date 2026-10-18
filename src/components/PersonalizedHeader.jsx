import React, { useState } from 'react';
import { UserCheck, Sparkles, Star, Copy, Check, Heart } from 'lucide-react';

export default function PersonalizedHeader({ guestName, onOpenRsvp }) {
  const [copied, setCopied] = useState(false);
  const currentUrl = window.location.href;

  const copyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copy your invitation link:', currentUrl);
    }
  };

  return (
    <section id="welcome" className="py-8 px-4 sm:px-6 max-w-4xl mx-auto scroll-mt-24">
      <div className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden border-2 border-gold-400">
        
        {/* Shimmer top border */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-turmeric-500 via-gold-400 to-kumkum-600" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-kumkum-900/80 border border-gold-400 text-turmeric-400 text-[10px] font-serif uppercase tracking-[0.2em]">
              <Star className="w-3 h-3 text-gold-400 fill-gold-400" /> ॥ అతిథి దేవో భవ ॥
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-serif text-parchment-100 italic">
              Dearest {guestName || 'Respected Family & Friends'},
            </h2>
            
            <p className="text-xs sm:text-sm text-parchment-200/90 font-sans max-w-lg leading-relaxed">
              With the divine blessings of Lord Venkateswara Swamy, we eagerly request the pleasure of your presence and warm blessings at our marriage rituals and Kalyana Vindu feast.
            </p>
            
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2 text-xs text-gold-300 font-sans">
              <span className="flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-turmeric-400" /> Invitation: <strong>Family &amp; Guests Included</strong>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-turmeric-400" /> Dining: <strong>Kalyana Vindu Bhojanam</strong>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 min-w-[170px]">
            <button
              onClick={onOpenRsvp}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-turmeric-500 to-gold-500 text-emerald-950 text-xs font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-lg text-center"
            >
              Respond To Invitation
            </button>
            
            <button
              onClick={copyInviteLink}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-gold-400/60 text-gold-300 text-xs hover:bg-gold-500/10 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied!' : 'Copy Personal Pass'}</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
