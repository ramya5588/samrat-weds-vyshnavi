import React from 'react';
import invitationDetails from '../assets/invitation-details-v3.webp';

export default function InvitationDetailsReveal() {
  return <section className="inline-details" aria-label="Wedding invitation details">
    <img src={invitationDetails} alt="Detailed wedding invitation for Samrat and Vyshnavi" />
  </section>;
}
