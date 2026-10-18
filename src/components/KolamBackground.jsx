import React, { useEffect, useRef } from 'react';

export default function KolamBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Draw intricate South Indian Kolam (Muggulu) Mandala in background
    const drawKolamPattern = (cx, cy, radius, rotation) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);

      ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
      ctx.lineWidth = 1.5;

      const petals = 12;
      for (let i = 0; i < petals; i++) {
        const angle = (i * 2 * Math.PI) / petals;
        ctx.save();
        ctx.rotate(angle);

        // Petal loop
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(radius * 0.5, radius * 0.8, 0, radius);
        ctx.quadraticCurveTo(-radius * 0.5, radius * 0.8, 0, 0);
        ctx.stroke();

        // Inner lotus element
        ctx.beginPath();
        ctx.arc(0, radius * 0.5, radius * 0.15, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(251, 192, 45, 0.2)';
        ctx.stroke();

        ctx.restore();
      }

      // Concentric sacred circles
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.3, 0, Math.PI * 2);
      ctx.arc(0, 0, radius * 0.75, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.12)';
      ctx.stroke();

      ctx.restore();
    };

    let rotationAngle = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      rotationAngle += 0.0005;

      // Draw 3 Kolam Mandalas on canvas
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      drawKolamPattern(centerX, centerY, Math.min(canvas.width, canvas.height) * 0.4, rotationAngle);
      drawKolamPattern(centerX - 350, centerY - 250, 180, -rotationAngle * 0.7);
      drawKolamPattern(centerX + 350, centerY + 250, 180, -rotationAngle * 0.7);

      animationFrameId = requestAnimationFrame(render);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      drawKolamPattern(canvas.width / 2, canvas.height / 2, Math.min(canvas.width, canvas.height) * 0.4, 0);
    } else {
      render();
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
    />
  );
}
