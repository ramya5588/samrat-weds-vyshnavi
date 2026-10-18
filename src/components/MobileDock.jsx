import React from 'react';
import { CalendarDays, Heart, MapPin, Sparkles } from 'lucide-react';

export default function MobileDock({ onRsvp }) {
  return <nav className="mobile-dock" aria-label="Quick navigation">
    <a href="#story"><Heart/><span>Story</span></a>
    <a href="#schedule"><CalendarDays/><span>Rituals</span></a>
    <button onClick={onRsvp}><span className="dock-rsvp"><Sparkles/></span><b>RSVP</b></button>
    <a href="#venue"><MapPin/><span>Venue</span></a>
  </nav>;
}
