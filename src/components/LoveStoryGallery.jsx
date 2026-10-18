import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import useModalA11y from '../hooks/useModalA11y';
import gardenWalk from '../assets/gallery-couple-garden-walk-v1.jpg';
import motorcycle from '../assets/gallery-couple-motorcycle-v1.jpg';
import groomTraditional from '../assets/gallery-groom-traditional-v1.jpg';
import brideTraditional from '../assets/gallery-bride-traditional-v1.jpg';
import embrace from '../assets/gallery-couple-embrace-v1.jpg';

const moments = [
  {
    src: gardenWalk,
    motif: '🪷',
    telugu: 'ఇరు మనసులు — ఒకే ప్రయాణం',
    english: 'Two hearts, one beautiful journey.',
  },
  {
    src: motorcycle,
    motif: '👣',
    telugu: 'ఏడు అడుగుల బంధం',
    english: 'Seven steps, one forever.',
  },
  {
    src: groomTraditional,
    motif: '🪔',
    telugu: 'మూడు ముళ్ల బంధం',
    english: 'Three sacred knots, two hearts united.',
  },
  {
    src: brideTraditional,
    motif: '✨',
    telugu: 'జన్మ జన్మల అనుబంధం',
    english: 'A bond written beyond a lifetime.',
  },
  {
    src: embrace,
    motif: '♾️',
    telugu: 'ప్రతి జన్మలో — నువ్వే నా తోడు',
    english: 'In every lifetime, I choose you.',
  },
];

function LotusBloom() {
  return (
    <svg className="journey-lotus" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 38c-7-6-10-13 0-24 10 11 7 18 0 24Z" />
      <path d="M22 38C13 35 8 29 12 18c11 5 13 12 10 20Z" />
      <path d="M26 38c9-3 14-9 10-20-11 5-13 12-10 20Z" />
      <path d="M20 38C11 40 5 35 5 25c11 1 15 6 15 13Z" />
      <path d="M28 38c9 2 15-3 15-13-11 1-15 6-15 13Z" />
      <path className="lotus-base" d="M10 39c8-3 20-3 28 0-7 5-21 5-28 0Z" />
    </svg>
  );
}

function GalleryMoment({ moment, index, onOpen }) {
  const itemRef = useRef(null);
  const buttonRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const side = index % 2 === 0 ? 'left' : 'right';

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return undefined;
    }
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.05, rootMargin: '0px 0px -35% 0px' });
    if (itemRef.current) observer.observe(itemRef.current);
    return () => observer.disconnect();
  }, []);

  const updateTilt = (event) => {
    if (event.pointerType === 'touch') return;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    buttonRef.current.style.setProperty('--touch-tilt-y', `${x * 2.2}deg`);
    buttonRef.current.style.setProperty('--touch-tilt-x', `${y * -1.6}deg`);
  };

  const resetTilt = () => {
    buttonRef.current?.style.setProperty('--touch-tilt-y', '0deg');
    buttonRef.current?.style.setProperty('--touch-tilt-x', '0deg');
  };

  return (
    <article ref={itemRef} className={`journey-moment ${side} ${visible ? 'is-visible' : ''}`}>
      <div className="journey-photo-cell">
        <button
          ref={buttonRef}
          type="button"
          className="journey-photo-frame"
          onClick={() => onOpen(index, buttonRef.current)}
          onPointerMove={updateTilt}
          onPointerLeave={resetTilt}
          onPointerCancel={resetTilt}
          aria-label={`Open gallery photograph ${index + 1}`}
        >
          <img loading="lazy" decoding="async" src={moment.src} alt={`Samrat and Vyshnavi, memory ${index + 1}`} />
          <span className="journey-frame-corner top" aria-hidden="true" />
          <span className="journey-frame-corner bottom" aria-hidden="true" />
        </button>
      </div>

      <span className="journey-connector" aria-hidden="true" />
      <LotusBloom />

      <div className={`journey-phrase ${moment.telugu ? '' : 'phrase-ornament-only'}`}>
        {moment.telugu ? <>
          <span className="journey-motif" aria-hidden="true">{moment.motif}</span>
          <p lang="te">{moment.telugu}</p>
          <span className="journey-translation">{moment.english}</span>
        </> : <span className="quiet-flourish" aria-hidden="true">❦</span>}
      </div>
    </article>
  );
}

function GalleryFinale({ visible, finaleRef }) {
  return (
    <footer ref={finaleRef} className={`garland-finale ${visible ? 'is-visible' : ''}`}>
      <div className="finale-ornament" aria-hidden="true"><i /><span>🪷</span><i /></div>
      <p className="finale-kicker">OUR STORY CONTINUES</p>
      <h3>Every memory led us here.</h3>
      <span>Now, let the celebrations begin.</span>
      <div className="finale-flow-cue" aria-hidden="true"><i /><b>⌄</b></div>
      <div className="final-petals" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => <i key={index} style={{ '--petal-delay': `${index * .14}s` }} />)}
      </div>
    </footer>
  );
}

export default function LoveStoryGallery() {
  const galleryRef = useRef(null);
  const clipRef = useRef(null);
  const finaleRef = useRef(null);
  const pinchDistance = useRef(null);
  const pinchZoomStart = useRef(1);
  const closeTimer = useRef(null);
  const [activePhoto, setActivePhoto] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [flight, setFlight] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [finaleVisible, setFinaleVisible] = useState(false);

  const closePhoto = useCallback(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setLightboxOpen(false);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setActivePhoto(null), reduced ? 0 : 420);
  }, []);
  const dialogRef = useModalA11y(activePhoto !== null, closePhoto);

  const openPhoto = useCallback((index, button) => {
    const image = button?.querySelector('img');
    if (!image) return;
    const origin = image.getBoundingClientRect();
    const naturalWidth = image.naturalWidth || origin.width;
    const naturalHeight = image.naturalHeight || origin.height;
    const maxWidth = window.innerWidth * .92;
    const maxHeight = window.innerHeight * .84;
    const scale = Math.min(maxWidth / naturalWidth, maxHeight / naturalHeight);
    const width = naturalWidth * scale;
    const height = naturalHeight * scale;
    setFlight({
      origin: { left: origin.left, top: origin.top, width: origin.width, height: origin.height },
      target: { left: (window.innerWidth - width) / 2, top: (window.innerHeight - height) / 2, width, height },
    });
    setZoom(1);
    setActivePhoto(index);
    setLightboxOpen(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setLightboxOpen(true)));
  }, []);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;
    const updateThread = () => {
      frame = undefined;
      const rect = gallery.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight * .35);
      const progress = reduced ? 1 : Math.min(1, Math.max(0, (window.innerHeight * .65 - rect.top) / travel));
      clipRef.current?.setAttribute('height', String(progress * 1000));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateThread);
    };
    updateThread();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setFinaleVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setFinaleVisible(true);
        observer.disconnect();
      }
    }, { threshold: .08, rootMargin: '0px 0px -10% 0px' });
    if (finaleRef.current) observer.observe(finaleRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const distanceBetweenTouches = (touches) => Math.hypot(
    touches[0].clientX - touches[1].clientX,
    touches[0].clientY - touches[1].clientY,
  );

  const handleTouchStart = (event) => {
    if (event.touches.length !== 2) return;
    pinchDistance.current = distanceBetweenTouches(event.touches);
    pinchZoomStart.current = zoom;
  };

  const handleTouchMove = (event) => {
    if (event.touches.length !== 2 || pinchDistance.current === null) return;
    if (event.cancelable) event.preventDefault();
    const nextZoom = pinchZoomStart.current * (distanceBetweenTouches(event.touches) / pinchDistance.current);
    setZoom(Math.min(4, Math.max(1, nextZoom)));
  };

  const handleTouchEnd = () => { pinchDistance.current = null; };
  const position = lightboxOpen ? flight?.target : flight?.origin;

  return (
    <section ref={galleryRef} id="story" className="garland-gallery" aria-labelledby="gallery-title">
      <header className="garland-heading">
        <span>MOMENTS TO CHERISH</span>
        <h2 id="gallery-title">Our Gallery</h2>
        <i aria-hidden="true" />
      </header>

      <div className="garland-thread" aria-hidden="true">
        <svg viewBox="0 0 100 1000" preserveAspectRatio="none">
          <defs>
            <clipPath id="thread-progress-clip">
              <rect ref={clipRef} x="0" y="0" width="100" height="0" />
            </clipPath>
          </defs>
          <path className="thread-guide" d="M50 0 C44 95 57 165 50 250 C43 340 58 410 50 500 C42 590 57 665 50 750 C43 840 56 915 50 1000" />
          <path className="thread-drawn" clipPath="url(#thread-progress-clip)" d="M50 0 C44 95 57 165 50 250 C43 340 58 410 50 500 C42 590 57 665 50 750 C43 840 56 915 50 1000" />
        </svg>
      </div>

      <div className="garland-moments">
        {moments.map((moment, index) => (
          <GalleryMoment key={moment.src} moment={moment} index={index} onOpen={openPhoto} />
        ))}
      </div>

      <GalleryFinale finaleRef={finaleRef} visible={finaleVisible} />

      {activePhoto !== null && flight && <div
        className={`journey-lightbox ${lightboxOpen ? 'is-open' : ''}`}
        onPointerDown={(event) => event.target === event.currentTarget && closePhoto()}
      >
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={`Gallery photograph ${activePhoto + 1}`}>
          <button className="journey-lightbox-close" type="button" onClick={closePhoto} aria-label="Close photograph"><X /></button>
          <div
            className="journey-lightbox-flight"
            style={{ left: position.left, top: position.top, width: position.width, height: position.height }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onDoubleClick={() => setZoom((current) => current > 1 ? 1 : 2)}
          >
            <img src={moments[activePhoto].src} alt={`Samrat and Vyshnavi, enlarged memory ${activePhoto + 1}`} style={{ transform: `scale(${zoom})` }} />
          </div>
        </div>
      </div>}
    </section>
  );
}
