import React, { useState } from 'react';
import FloatingParticles from './components/FloatingParticles';
import AudioPlayer from './components/AudioPlayer';
import EnvelopeReveal from './components/EnvelopeReveal';
import LoveStoryGallery from './components/LoveStoryGallery';
import VenueGuide from './components/VenueGuide';
import Footer from './components/Footer';
import InvitationDetailsReveal from './components/InvitationDetailsReveal';
import VivahaMahotsavamPage from './components/VivahaMahotsavamPage';
import SangeetInvitationPage from './components/SangeetInvitationPage';
import ReceptionInvitationPage from './components/ReceptionInvitationPage';
import FamilyClosingInvitationPage from './components/FamilyClosingInvitationPage';
import ScratchDateReveal from './components/ScratchDateReveal';

export default function App() {
  const [invitationOpen, setInvitationOpen] = useState(false);
  const [guestName] = useState(() => (new URLSearchParams(window.location.search).get('guest') || '').trim().slice(0, 100));
  
  return (
    <div className="relative min-h-screen bg-noir text-parchment-100 selection:bg-gold-500 selection:text-emerald-950 font-sans overflow-x-hidden">
      
      {/* Nadaswaram Mangala Vadyam Audio Player */}
      <AudioPlayer />

      {/* Sacred Venkateswara Swamy V & S Unrolling Kalyana Patrika */}
      {!invitationOpen && (
        <EnvelopeReveal 
          guestName={guestName}
          onOpen={() => {
            window.dispatchEvent(new Event('wedding:music-request'));
            setInvitationOpen(true);
          }} 
        />
      )}

      {/* Persistent flower field across the entire opened invitation */}
      {invitationOpen && <FloatingParticles />}

      {/* Main Wedding Invitation Content */}
      {invitationOpen && <div className="invitation-flow">
        <main>
          <InvitationDetailsReveal />
          <ScratchDateReveal />
          <VivahaMahotsavamPage />
          <SangeetInvitationPage />
          <ReceptionInvitationPage />
          <FamilyClosingInvitationPage />
          <LoveStoryGallery />

          {/* One-at-a-time directions slider for every celebration venue */}
          <VenueGuide />
        </main>

        {/* Footer */}
        <Footer />

      </div>}

      {/* Modals */}
    </div>
  );
}
