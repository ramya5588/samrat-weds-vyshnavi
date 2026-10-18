import React from 'react';
import { wedding } from '../config/wedding';

export default function Footer() {
  return (
    <footer className="invitation-closing" aria-labelledby="closing-blessing">
      <div className="closing-ornament" aria-hidden="true">✦</div>

      <div className="closing-monogram" aria-label={`${wedding.couple.monogram} monogram`}>
        {wedding.couple.monogram}
      </div>

      <p className="closing-sacred-label">శుభమస్తు</p>
      <blockquote id="closing-blessing">
        “సర్వే జనాః సుఖినో భవంతు”
      </blockquote>
      <p className="closing-translation">May all beings everywhere be happy and free</p>

      <div className="closing-divider" aria-hidden="true"><span>✦</span></div>

      <p className="closing-details">
        {wedding.couple.displayName}
        <span aria-hidden="true">•</span>
        August 30, 2026
        <span aria-hidden="true">•</span>
        Sattenapalli
      </p>

      <p className="closing-copyright">© 2026 {wedding.couple.displayName} Subha Kalyanam.</p>
    </footer>
  );
}
