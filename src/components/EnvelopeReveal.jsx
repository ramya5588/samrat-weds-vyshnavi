import React, { useState } from 'react';
import invitationCover from '../assets/invitation-cover-v3.jpg';

export default function EnvelopeReveal({ onOpen, guestName }) {
  const [opening, setOpening] = useState(false);

  const openInvitation = () => {
    if (opening) return;
    setOpening(true);
    onOpen();
  };

  return <div className={`cover-gate ${opening ? 'is-opening' : ''}`} role="dialog" aria-modal="true" aria-label="Open wedding invitation">
    <div className="cover-ambient" aria-hidden="true" />
    <button className="cover-art-button" onClick={openInvitation} disabled={opening} aria-label="Open Samrat and Vyshnavi's invitation">
      <img src={invitationCover} alt="Illustrated invitation for Samrat and Vyshnavi" decoding="async" fetchPriority="high" />
    </button>
    {guestName && <p className="cover-personal">Especially for <strong>{guestName}</strong></p>}
  </div>;
}
