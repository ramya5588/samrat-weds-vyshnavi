import React, { useEffect, useRef, useState } from 'react';
import receptionInvitation from '../assets/reception-invitation-final.png';

export default function ReceptionInvitationPage() {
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
      className={`reception-invitation-page ${visible ? 'is-visible' : ''}`}
      aria-label="Reception invitation"
    >
      <img
        src={receptionInvitation}
        alt="Reception invitation for Thursday, September 3, 2026"
        loading="lazy"
        decoding="async"
        width="864"
        height="1821"
      />
    </section>
  );
}
