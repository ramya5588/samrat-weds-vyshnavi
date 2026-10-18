import React, { useEffect, useRef, useState } from 'react';
import sangeetInvitation from '../assets/sangeet-ceremony-final.png';

export default function SangeetInvitationPage() {
  const pageRef = useRef(null);
  const [visible, setVisible] = useState(false);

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
    }, { threshold: 0.08, rootMargin: '0px 0px 8% 0px' });

    if (pageRef.current) observer.observe(pageRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={pageRef}
      className={`sangeet-invitation-page ${visible ? 'is-visible' : ''}`}
      aria-label="Sangeet Ceremony invitation"
    >
      <img
        src={sangeetInvitation}
        alt="Sangeet Ceremony invitation for Wednesday, September 2, 2026"
        loading="lazy"
        decoding="async"
        width="853"
        height="1844"
      />
    </section>
  );
}
