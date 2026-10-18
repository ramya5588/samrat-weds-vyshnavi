import React, { useEffect, useState } from 'react';
import { X, Check, Heart, Sparkles, Utensils, Send, User, Mail, ChevronRight, ChevronLeft } from 'lucide-react';
import confetti from 'canvas-confetti';
import { saveRsvp } from '../utils/storage';
import { wedding } from '../config/wedding';
import useModalA11y from '../hooks/useModalA11y';

export default function RsvpForm({ isOpen, onClose, initialGuestName = '' }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const dialogRef = useModalA11y(isOpen, onClose);
  
  const [formData, setFormData] = useState({
    fullName: initialGuestName,
    email: '',
    attending: 'yes',
    guestCount: 1,
    plusOneName: '',
    mealChoice: 'Traditional South Indian Pure Veg Kalyana Vindu (Gutti Vankaya, Avakaya Pulihora, Bobbatlu)',
    dietaryNotes: '',
    events: ['nalugu_ceremony', 'snathakam_vratham', 'lagna_sumuhurtham', 'kalyana_vindu'],
    songRequest: '',
    message: ''
  });

  useEffect(() => {
    if (isOpen && initialGuestName) {
      setFormData((current) => ({ ...current, fullName: current.fullName || initialGuestName }));
    }
  }, [initialGuestName, isOpen]);

  if (!isOpen) return null;

  const handleNext = (e) => {
    e.preventDefault();
    if (step === 1 && !formData.fullName) {
      setError('Please enter your full name.');
      return;
    }
    setError('');
    if (step === 1 && formData.attending === 'no') setStep(3);
    else if (step < 3) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step === 3 && formData.attending === 'no') setStep(1);
    else if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const saved = saveRsvp(formData);
    if (!saved) {
      setError('We could not save your response on this device. Please try again.');
      return;
    }

    if (formData.attending === 'yes') {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#FBC02D', '#D32F2F', '#D4AF37', '#FAF6ED']
      });
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && resetForm()}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="rsvp-title" className="relative w-full max-w-2xl bg-kumkum-950/95 border-2 border-gold-400 rounded-[1.75rem] p-5 sm:p-10 shadow-2xl overflow-hidden max-h-[92svh] overflow-y-auto">
        
        {/* Top Gold Shimmer line */}
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-turmeric-500 via-gold-400 to-kumkum-600" />

        {/* Close Button */}
        <button
          onClick={resetForm}
          aria-label="Close RSVP form"
          className="absolute top-5 right-5 p-2 rounded-full bg-kumkum-900 text-gold-300 hover:text-gold-100 border border-gold-400 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="text-center space-y-2 mb-8">
              <span className="text-[10px] uppercase tracking-[0.3em] text-turmeric-400 font-sans font-medium flex items-center justify-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Step {step} of 3 <Sparkles className="w-3.5 h-3.5" />
              </span>
              <h3 id="rsvp-title" className="text-3xl sm:text-4xl font-serif italic text-gold-gradient">
                RSVP &amp; Kalyana Vindu
              </h3>
              <p className="text-xs text-parchment-200/80 font-sans">
                Kindly respond by {wedding.rsvpDeadline}
              </p>
              {error && <p role="alert" className="text-sm text-red-200 bg-red-950/60 border border-red-400/40 rounded-xl px-3 py-2">{error}</p>}
            </div>

            <form onSubmit={step === 3 ? handleSubmit : handleNext} className="space-y-6">
              
              {/* STEP 1: Basic Info */}
              {step === 1 && (
                <div className="space-y-5 animate-fadeIn">
                  
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gold-300 mb-2 font-sans">
                      Will You Be Joining Our Subha Kalyanam? *
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, attending: 'yes' })}
                        className={`p-4 rounded-2xl border text-center transition-all ${formData.attending === 'yes' ? 'bg-gold-500/20 border-gold-400 text-gold-200 shadow-lg' : 'bg-kumkum-900/40 border-gold-400/30 text-parchment-200/60 hover:border-gold-400/60'}`}
                      >
                        <Heart className={`w-5 h-5 mx-auto mb-1 ${formData.attending === 'yes' ? 'text-gold-400 fill-gold-400' : ''}`} />
                        <span className="block font-serif text-lg italic">Joyfully Accepts</span>
                        <span className="text-[10px] uppercase tracking-wider block text-turmeric-400">We will attend &amp; bless</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, attending: 'no' })}
                        className={`p-4 rounded-2xl border text-center transition-all ${formData.attending === 'no' ? 'bg-gold-500/20 border-gold-400 text-gold-200 shadow-lg' : 'bg-kumkum-900/40 border-gold-400/30 text-parchment-200/60 hover:border-gold-400/60'}`}
                      >
                        <X className="w-5 h-5 mx-auto mb-1 text-gold-400/80" />
                        <span className="block font-serif text-lg italic">Regretfully Declines</span>
                        <span className="text-[10px] uppercase tracking-wider block text-turmeric-400">Sending warm blessings</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gold-300 mb-1.5 font-sans">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 w-4 h-4 text-gold-400/60" />
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Sri Raghava Rao & Family"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-kumkum-900/80 border border-gold-400 text-parchment-100 placeholder-parchment-200/40 focus:border-gold-300 focus:outline-none text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gold-300 mb-1.5 font-sans">
                        Email or Mobile Phone Number
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-gold-400/60" />
                        <input
                          type="text"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="+91 98765 43210 or email@domain.com"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-kumkum-900/80 border border-gold-400 text-parchment-100 placeholder-parchment-200/40 focus:border-gold-300 focus:outline-none text-sm"
                        />
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* STEP 2: Kalyana Vindu Bhojanam Options */}
              {step === 2 && formData.attending === 'yes' && (
                <div className="space-y-5 animate-fadeIn">
                  
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gold-300 mb-2 font-sans">
                      Number of Attending Family Members
                    </label>
                    <div className="flex gap-4">
                      {[1, 2, 3, 4].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setFormData({ ...formData, guestCount: num })}
                          className={`flex-1 py-3 rounded-xl border text-center font-serif text-sm transition-all ${formData.guestCount === num ? 'bg-gold-500/20 border-gold-400 text-gold-200 font-bold' : 'bg-kumkum-900/40 border-gold-400/20 text-parchment-200/60'}`}
                        >
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gold-300 mb-1.5 font-sans flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-turmeric-400" /> Kalyana Vindu Feast Preference
                    </label>
                    <select
                      value={formData.mealChoice}
                      onChange={(e) => setFormData({ ...formData, mealChoice: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-kumkum-900 border border-gold-400 text-parchment-100 focus:border-gold-300 focus:outline-none text-sm"
                    >
                      <option value="Traditional Pure Veg Kalyana Vindu">Traditional Pure Veg Kalyana Vindu (Banana Leaf Feast)</option>
                      <option value="Jain Pure Veg Vindu">Jain Pure Veg Feast (No Onion / No Garlic)</option>
                      <option value="Royal Non-Veg & Seafood Feast">Non-Veg Reception Dinner (Gongura Mutton & Royyala Iguru)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gold-300 mb-1.5 font-sans">
                      Special Dietary Notes or Allergies
                    </label>
                    <input
                      type="text"
                      value={formData.dietaryNotes}
                      onChange={(e) => setFormData({ ...formData, dietaryNotes: e.target.value })}
                      placeholder="e.g. Diabetics options, Less spice, Nut allergy"
                      className="w-full px-4 py-3 rounded-xl bg-kumkum-900/80 border border-gold-400 text-parchment-100 placeholder-parchment-200/40 focus:border-gold-300 focus:outline-none text-sm"
                    />
                  </div>

                </div>
              )}

              {/* STEP 3: Blessings & Song Request */}
              {step === 3 && (
                <div className="space-y-5 animate-fadeIn">
                  
                  {formData.attending === 'yes' && (
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gold-300 mb-1.5 font-sans">
                        Favorite Song Request For Reception Music
                      </label>
                      <input
                        type="text"
                        value={formData.songRequest}
                        onChange={(e) => setFormData({ ...formData, songRequest: e.target.value })}
                        placeholder="e.g. Seetharama Kalyanam / Telugu Classical"
                        className="w-full px-4 py-3 rounded-xl bg-kumkum-900/80 border border-gold-400 text-parchment-100 placeholder-parchment-200/40 focus:border-gold-300 focus:outline-none text-sm"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gold-300 mb-1.5 font-sans">
                      Auspicious Blessings &amp; Message To The Couple
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your warm blessings and wishes (Aasheervadamulu)..."
                      className="w-full px-4 py-3 rounded-xl bg-kumkum-900/80 border border-gold-400 text-parchment-100 placeholder-parchment-200/40 focus:border-gold-300 focus:outline-none text-sm resize-none"
                    />
                  </div>

                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-gold-400/20">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center gap-1 px-4 py-2 rounded-full border border-gold-400/40 text-gold-300 text-xs hover:bg-gold-500/10 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                ) : <div />}

                {step < 3 ? (
                  <button
                    type="submit"
                    className="flex items-center gap-1 px-6 py-2.5 rounded-full bg-gradient-to-r from-turmeric-500 to-gold-500 text-emerald-950 font-bold uppercase tracking-widest text-xs shadow-lg hover:scale-105 transition-all"
                  >
                    Continue <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-turmeric-500 via-gold-500 to-kumkum-600 text-emerald-950 font-bold uppercase tracking-widest text-xs shadow-xl hover:scale-105 transition-all"
                  >
                    <Send className="w-4 h-4" /> Submit RSVP &amp; Blessings
                  </button>
                )}
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation Success Screen */
          <div className="text-center space-y-6 py-6 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-gold-500/20 border-2 border-gold-400 text-gold-300 flex items-center justify-center mx-auto shadow-2xl">
              <Check className="w-8 h-8 text-gold-400" />
            </div>

            <h3 className="text-3xl sm:text-4xl font-serif italic text-gold-gradient">
              Aasheervadamulu Registered!
            </h3>

            <p className="text-sm text-parchment-200/90 font-sans max-w-md mx-auto leading-relaxed">
              Thank you, <strong>{formData.fullName}</strong>. We look forward to receiving your blessings at {wedding.venue.name}!
            </p>

            <div className="pt-4">
              <button
                onClick={resetForm}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-turmeric-500 to-gold-500 text-emerald-950 font-bold uppercase tracking-widest text-xs shadow-lg"
              >
                Return To Kalyana Patrika
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
