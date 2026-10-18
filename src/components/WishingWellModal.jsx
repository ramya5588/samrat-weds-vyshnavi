import React from 'react';
import { X, Gift, Heart, Flower2 } from 'lucide-react';
import useModalA11y from '../hooks/useModalA11y';

export default function WishingWellModal({ isOpen, onClose }) {
  const dialogRef = useModalA11y(isOpen, onClose);
  if (!isOpen) return null;
  return <div className="modal-backdrop" onMouseDown={(e)=>e.target===e.currentTarget&&onClose()}>
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="blessings-title" className="blessings-dialog">
      <button className="modal-close" onClick={onClose} aria-label="Close blessings dialog"><X /></button>
      <div className="blessing-icon"><Gift /></div>
      <p className="ritual-telugu">మీ ఆశీస్సులే మా మహాభాగ్యం</p>
      <h2 id="blessings-title">Your blessings are our gift</h2>
      <p>Your presence, smiles and aasheervadam are all that we wish for as we begin married life.</p>
      <div className="blessing-note"><Flower2 /><span>No payment account or gift registry is published on this invitation. Please contact the family directly if you would like to send a gift.</span><Heart /></div>
      <button className="primary-cta" onClick={onClose}>With love &amp; blessings</button>
    </div>
  </div>;
}
