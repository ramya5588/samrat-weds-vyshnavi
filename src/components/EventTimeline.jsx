import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, MapPin, Shirt, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { createGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { wedding, weddingEvents } from '../config/wedding';
import SectionReveal from './SectionReveal';
import ritualStories from '../assets/ritual-stories-v1.jpg';

export default function EventTimeline() {
  const railRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = (index) => {
    const next = Math.max(0, Math.min(weddingEvents.length - 1, index));
    const rail = railRef.current;
    const card = rail?.children[next];
    if (rail && card) {
      const targetLeft = card.offsetLeft - ((rail.clientWidth - card.clientWidth) / 2);
      rail.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }
    setActive(next);
  };

  useEffect(() => {
    if (paused) return undefined;
    const interval = setInterval(() => goTo((active + 1) % weddingEvents.length), 7200);
    return () => clearInterval(interval);
  }, [active, paused]);

  const eventPayload = (event) => ({ ...event, title: `${event.title} — ${wedding.couple.displayName} Kalyanam` });

  return (
    <SectionReveal>
      <section id="schedule" className="section-shell">
        <div className="section-heading">
          <span>మంగళ వేడుకలు • Kalyanam itinerary</span>
          <h2>Sacred celebrations</h2>
          <p>A living story of our rituals—each chapter moves automatically, or swipe at your own pace.</p>
        </div>

        <div className="slider-controls" aria-label="Ritual slider controls">
          <button onClick={() => goTo((active - 1 + weddingEvents.length) % weddingEvents.length)} aria-label="Previous ritual"><ChevronLeft /></button>
          <div>{weddingEvents.map((event, index) => <button key={event.id} onClick={() => goTo(index)} aria-label={`View ${event.title}`} className={active === index ? 'active' : ''} />)}</div>
          <button onClick={() => goTo((active + 1) % weddingEvents.length)} aria-label="Next ritual"><ChevronRight /></button>
          <button onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Resume automatic ritual slider' : 'Pause automatic ritual slider'} className="auto-toggle">{paused?<Play/>:<Pause/>}</button>
        </div>

        <div ref={railRef} className="ritual-rail" onPointerDown={()=>setPaused(true)} onPointerUp={()=>setPaused(false)} onPointerCancel={()=>setPaused(false)} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onScroll={(e) => {
          const width = e.currentTarget.firstElementChild?.getBoundingClientRect().width || 1;
          setActive(Math.round(e.currentTarget.scrollLeft / (width + 16)));
        }}>
          {weddingEvents.map((event, index) => (
            <article key={event.id} className="ritual-card">
              <div className="ritual-story-image" style={{ backgroundImage: `url(${ritualStories})`, backgroundPosition: `center ${index * 33.333}%` }} role="img" aria-label={`Hand-painted scene of ${event.title}`}>
                <span>{event.telugu}</span>
              </div>
              <div className="ritual-number"><span>{event.symbol}</span><small>0{index + 1}</small></div>
              <h3>{event.title}</h3>
              <span className="ritual-badge">{event.badge}</span>
              <div className="ritual-meta">
                <p><Calendar />{event.date}</p><p><Clock />{event.time}</p><p><MapPin />{event.location}</p><p><Shirt />{event.dressCode}</p>
              </div>
              <p className="ritual-description">{event.description}</p>
              <div className="ritual-actions">
                <a href={createGoogleCalendarUrl(eventPayload(event))} target="_blank" rel="noopener noreferrer"><Calendar />Google</a>
                <button onClick={() => downloadIcsFile(eventPayload(event))}>Download iCal</button>
              </div>
            </article>
          ))}
        </div>
        <p className="swipe-hint">{paused ? 'Paused for you • swipe or press play' : 'Auto-playing • touch to pause'}</p>
      </section>
    </SectionReveal>
  );
}
