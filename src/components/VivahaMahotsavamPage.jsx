import React, { useEffect, useRef, useState } from 'react';
import vivahaMahotsavam from '../assets/vivaha-mahotsavam-final.png';

export default function VivahaMahotsavamPage() {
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
      className={`vivaha-page ${visible ? 'is-visible' : ''}`}
      aria-label="Vivaha Mahotsavam invitation"
    >
      <img
        src={vivahaMahotsavam}
        alt="Vivaha Mahotsavam invitation for Sunday, August 30, 2026"
        loading="lazy"
        decoding="async"
        width="887"
        height="1774"
      />
    </section>
  );
}
