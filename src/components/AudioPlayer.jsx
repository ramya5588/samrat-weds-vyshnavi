import React, { useCallback, useEffect, useRef, useState } from 'react';
import weddingMusic from '../assets/wedding-invitation-music-v1.mp3';

function MangalaMusicIcon({ playing }) {
  return (
    <span className={`mangala-music-seal ${playing ? 'is-playing' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <path className="seal-flame" d="M24 7c4.8 5.6 5.4 9.2 0 13.2-5.4-4-4.8-7.6 0-13.2Z" />
        <path className="seal-diya" d="M13 22h22c-1.2 8.1-5 12-11 12s-9.8-3.9-11-12Z" />
        <path className="seal-base" d="M18 36h12M15 40h18" />
        <path className="seal-note left" d="M10 17V9l6-1v7" />
        <circle className="seal-note left" cx="9" cy="18" r="2" />
        <circle className="seal-note left" cx="15" cy="16" r="2" />
        <path className="seal-note right" d="M37 18V10l5 2" />
        <circle className="seal-note right" cx="36" cy="19" r="2" />
      </svg>
      {!playing && <i className="music-paused-mark" />}
    </span>
  );
}

export default function AudioPlayer() {
  const audioRef = useRef(null);
  const isPlayingRef = useRef(false);
  const resumeAfterVisibilityRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [message, setMessage] = useState('Tap to play wedding music');

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || isPlayingRef.current) return true;

    try {
      audio.volume = 0.58;
      await audio.play();
      isPlayingRef.current = true;
      setIsPlaying(true);
      setMessage('Wedding music playing');
      return true;
    } catch (error) {
      console.warn('Music could not start on this device', error);
      isPlayingRef.current = false;
      setIsPlaying(false);
      setMessage('Tap the music button to enable sound');
      return false;
    }
  }, []);

  const stopMusic = useCallback(() => {
    const audio = audioRef.current;
    if (audio) audio.pause();
    isPlayingRef.current = false;
    resumeAfterVisibilityRef.current = false;
    setIsPlaying(false);
    setMessage('Wedding music paused');
  }, []);

  useEffect(() => {
    const beginFromInvitationTap = () => { void startMusic(); };
    window.addEventListener('wedding:music-request', beginFromInvitationTap);
    return () => window.removeEventListener('wedding:music-request', beginFromInvitationTap);
  }, [startMusic]);

  useEffect(() => {
    const handleVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.hidden && isPlayingRef.current) {
        resumeAfterVisibilityRef.current = true;
        audio.pause();
        return;
      }

      if (!document.hidden && resumeAfterVisibilityRef.current) {
        resumeAfterVisibilityRef.current = false;
        void audio.play().catch(() => {
          isPlayingRef.current = false;
          setIsPlaying(false);
          setMessage('Tap the music button to resume');
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => () => {
    audioRef.current?.pause();
  }, []);

  const togglePlay = () => {
    if (isPlayingRef.current) stopMusic();
    else void startMusic();
  };

  return (
    <div className="traditional-music-wrap fixed bottom-6 right-6 z-50">
      <audio
        ref={audioRef}
        src={weddingMusic}
        loop
        preload="metadata"
        playsInline
        onPlay={() => {
          isPlayingRef.current = true;
          setIsPlaying(true);
        }}
        onPause={() => {
          if (!document.hidden) {
            isPlayingRef.current = false;
            setIsPlaying(false);
          }
        }}
        onError={() => {
          isPlayingRef.current = false;
          setIsPlaying(false);
          setMessage('Music could not be loaded');
        }}
      />

      <button
        type="button"
        onClick={togglePlay}
        className={`traditional-music-control ${isPlaying ? 'is-playing' : ''}`}
        title={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        aria-pressed={isPlaying}
      >
        <MangalaMusicIcon playing={isPlaying} />
      </button>
      <span className="sr-only" aria-live="polite">{message}</span>
    </div>
  );
}
