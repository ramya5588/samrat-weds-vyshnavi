import React, { useState } from 'react';
import { X, Sparkles, Copy, Check, Link, UserCheck } from 'lucide-react';
import useModalA11y from '../hooks/useModalA11y';

export default function GuestLinkGenerator({ isOpen, onClose }) {
  const [guestName, setGuestName] = useState('');
  const [copied, setCopied] = useState(false);
  const dialogRef = useModalA11y(isOpen, onClose);

  if (!isOpen) return null;

  const baseUrl = window.location.origin + window.location.pathname;
  const generatedUrl = guestName.trim()
    ? `${baseUrl}?guest=${encodeURIComponent(guestName.trim())}`
    : baseUrl;

  const copyGeneratedLink = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copy the invitation link:', generatedUrl);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="guest-link-title" className="relative w-full max-w-lg bg-emerald-950/95 border-2 border-gold-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden space-y-6">
        
        {/* Top Gold Line */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-gold-600 via-gold-300 to-gold-600" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close guest link generator"
          className="absolute top-5 right-5 p-2 rounded-full bg-emerald-900/60 text-gold-300 hover:text-gold-100 border border-gold-500/30 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-400 text-gold-400 flex items-center justify-center mx-auto shadow-lg">
            <Link className="w-6 h-6" />
          </div>
          <h3 id="guest-link-title" className="text-3xl font-serif italic text-gold-gradient">
            Personalized Pass Generator
          </h3>
          <p className="text-xs text-parchment-200/80 font-sans max-w-sm mx-auto">
            Create a warm, name-personalized invitation link for each guest or family.
          </p>
        </div>

        {/* Input Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-gold-300 mb-1.5 font-sans">
              Guest / Couple Name
            </label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Dr. Marcus Vance &amp; Family"
              className="w-full px-4 py-3 rounded-xl bg-emerald-900/60 border border-gold-500/30 text-parchment-100 placeholder-parchment-200/40 focus:border-gold-400 focus:outline-none text-sm"
            />
          </div>

          {/* Live Link Output */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-gold-300 mb-1.5 font-sans">
              Generated Invitation URL
            </label>
            <div className="p-3.5 rounded-xl bg-emerald-900/90 border border-gold-500/40 break-all text-xs font-mono text-gold-200 selection:bg-gold-500 selection:text-emerald-950">
              {generatedUrl}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={copyGeneratedLink}
            className="w-full py-3 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 text-emerald-950 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition-all"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Link Copied To Clipboard!' : 'Copy Guest Invitation Link'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
