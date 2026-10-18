import React, { useEffect, useRef, useState } from 'react';
import familyClosingInvitation from '../assets/family-closing-invitation-final.png';

export default function FamilyClosingInvitationPage() {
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
      className={`family-closing-page ${visible ? 'is-visible' : ''}`}
      aria-label="Invitation from the Chinni and Bhavirisetty families"
    >
      <img
        src={familyClosingInvitation}
        alt="Come witness the promises, share the laughter, and bless our beginning"
        loading="lazy"
        decoding="async"
        width="1122"
        height="1402"
      />
    </section>
  );
}
