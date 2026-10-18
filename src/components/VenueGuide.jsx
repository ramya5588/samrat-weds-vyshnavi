import React, { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Landmark,
  MapPin,
  Music2,
  Navigation,
  Sparkles,
} from 'lucide-react';
import SectionReveal from './SectionReveal';

const venues = [
  {
    type: 'Marriage',
    title: 'T.T.D. Kalyana Mandapam',
    address: 'Railway Station Road, Sattenapalle, Palnadu District',
    query: 'T.T.D. Kalyana Mandapam, Railway Station Road, Sattenapalle, Palnadu District, Andhra Pradesh',
    icon: Landmark,
    className: 'marriage',
  },
  {
    type: 'Sangeeth',
    title: 'Regenta Inn Bhavani',
    address: 'South India Shopping Mall backside, Nellore',
    query: 'Regenta Inn Bhavani, South India Shopping Mall backside, Nellore, Andhra Pradesh',
    icon: Music2,
    className: 'sangeeth',
  },
  {
    type: 'Reception',
    title: 'P.V.R. Kalyana Mandapam',
    address: 'Mini Bypass Road, Magunta Layout, Nellore',
    query: 'P.V.R. Kalyana Mandapam, Mini Bypass Road, Magunta Layout, Nellore, Andhra Pradesh',
    icon: Sparkles,
    className: 'reception',
  },
];

const mapsUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export default function VenueGuide() {
  const railRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = (index) => {
    const nextIndex = Math.max(0, Math.min(venues.length - 1, index));
    const rail = railRef.current;
    if (!rail) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollTo({
      left: nextIndex * rail.clientWidth,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
    setActiveIndex(nextIndex);
  };

  const handleScroll = () => {
    const rail = railRef.current;
    if (!rail || !rail.clientWidth) return;
    setActiveIndex(Math.max(0, Math.min(venues.length - 1, Math.round(rail.scrollLeft / rail.clientWidth))));
  };

  return (
    <SectionReveal>
      <section id="venue" className="directions-section" aria-labelledby="directions-title">
        <span className="directions-garland" aria-hidden="true" />

        <header className="directions-heading">
          <span>VENUE CLARIFICATIONS</span>
          <h2 id="directions-title">Get Directions</h2>
          <p>Every celebration, thoughtfully mapped for your journey</p>
        </header>

        <div className="directions-slider">
          <div
            ref={railRef}
            className="directions-rail"
            onScroll={handleScroll}
            aria-label="Wedding venue directions"
          >
            {venues.map((venue, index) => {
              const VenueIcon = venue.icon;
              return (
                <article className={`direction-card ${venue.className}`} key={venue.type}>
                  <div className="direction-map-art" aria-hidden="true">
                    <span className="route-line route-one" />
                    <span className="route-line route-two" />
                    <span className="route-lotus">✦</span>
                    <span className="venue-map-marker"><VenueIcon /></span>
                    <span className="route-label">NELLORE</span>
                  </div>

                  <div className="direction-card-copy">
                    <div className="direction-eyebrow">
                      <span>{venue.type}</span>
                      <b>{String(index + 1).padStart(2, '0')}</b>
                    </div>
                    <h3>{venue.title}</h3>
                    <p><MapPin aria-hidden="true" />{venue.address}</p>
                  </div>

                  <div className="direction-actions">
                    <a href={mapsUrl(venue.query)} target="_blank" rel="noopener noreferrer">
                      <Navigation aria-hidden="true" />
                      Open in Maps
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="directions-controls">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous venue"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <div aria-live="polite">
              <span>{venues[activeIndex].type}</span>
              <strong>{String(activeIndex + 1).padStart(2, '0')} / {String(venues.length).padStart(2, '0')}</strong>
            </div>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === venues.length - 1}
              aria-label="Next venue"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="directions-swipe-hint"><span aria-hidden="true">↔</span> Swipe to explore each venue</p>
      </section>
    </SectionReveal>
  );
}
