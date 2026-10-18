import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import CountdownTimer from './CountdownTimer';
import { wedding } from '../config/wedding';
import scratchArtwork from '../assets/scratch-date-v1.jpg';

export default function ScratchDateReveal() {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const lastPoint = useRef(null);
  const moveCount = useRef(0);
  const completedRef = useRef(false);
  const timers = useRef([]);
  const [revealed, setRevealed] = useState(false);

  const rainFlowers = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const flowers = ['🌸', '🌼', '🌺', '🌷'].map((text) => confetti.shapeFromText({ text, scalar: 2 }));
    for (let wave = 0; wave < 7; wave += 1) {
      timers.current.push(setTimeout(() => confetti({
        particleCount: 18,
        angle: 270,
        spread: 120,
        startVelocity: 8,
        gravity: .35,
        drift: (Math.random() - .5) * .5,
        ticks: 300,
        scalar: 1.15,
        origin: { x: Math.random(), y: -.08 },
        shapes: flowers,
      }), wave * 360));
    }
  };

  const completeReveal = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setRevealed(true);
    rainFlowers();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const drawSurface = () => {
      if (completedRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * ratio));
      canvas.height = Math.max(1, Math.round(rect.height * ratio));
      const context = canvas.getContext('2d');
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const gradient = context.createLinearGradient(0, 0, rect.width, rect.height);
      gradient.addColorStop(0, '#efcf55');
      gradient.addColorStop(.48, '#c99a12');
      gradient.addColorStop(1, '#e6bc37');
      context.fillStyle = gradient;
      context.fillRect(0, 0, rect.width, rect.height);
      context.fillStyle = 'rgba(255,248,220,.76)';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.font = `600 ${Math.max(20, rect.width * .085)}px Montserrat, sans-serif`;
      context.fillText('Scratch Here', rect.width / 2, rect.height / 2);
    };
    drawSurface();
    const observer = new ResizeObserver(drawSurface);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const pointFromEvent = (event) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const scratchTo = (point) => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const ratio = canvas.width / canvas.getBoundingClientRect().width;
    context.save();
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.globalCompositeOperation = 'destination-out';
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = Math.max(36, canvas.getBoundingClientRect().width * .12);
    context.beginPath();
    const previous = lastPoint.current || point;
    context.moveTo(previous.x, previous.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    context.restore();
    lastPoint.current = point;

    moveCount.current += 1;
    if (moveCount.current % 6 === 0) {
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      let sampled = 0;
      const step = 16 * 4;
      for (let index = 3; index < pixels.length; index += step) {
        sampled += 1;
        if (pixels[index] < 32) transparent += 1;
      }
      if (transparent / sampled > .34) completeReveal();
    }
  };

  return <section className="scratch-inline" aria-label="Scratch to reveal the wedding date">
    <div className="scratch-page">
      <div className="scratch-artwork">
        <img src={scratchArtwork} alt="Scratch-to-reveal save the date artwork" />
        <div className="scratch-reveal-window">
          <div className="scratch-date-underlay"><small>Sunday</small><strong>30</strong><span>August 2026</span></div>
          <canvas
            ref={canvasRef}
            className={revealed ? 'is-cleared' : ''}
            aria-label="Scratch here to reveal August 30, 2026"
            role="button"
            tabIndex={0}
            onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); completeReveal(); } }}
            onPointerDown={(event) => { drawing.current = true; lastPoint.current = pointFromEvent(event); event.currentTarget.setPointerCapture(event.pointerId); scratchTo(lastPoint.current); }}
            onPointerMove={(event) => { if (drawing.current) scratchTo(pointFromEvent(event)); }}
            onPointerUp={() => { drawing.current = false; lastPoint.current = null; }}
            onPointerCancel={() => { drawing.current = false; lastPoint.current = null; }}
          />
        </div>
        <div className="scratch-countdown"><CountdownTimer targetDate={wedding.muhurthamIso} /></div>
      </div>
      <p className="scratch-help">{revealed ? 'The date is yours to keep ✦' : 'Gently move your finger across the golden card'}</p>
    </div>
  </section>;
}
