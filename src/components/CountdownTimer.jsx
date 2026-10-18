import React, { useState, useEffect } from 'react';

export default function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +new Date(targetDate) - +new Date();
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const timeBlocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="countdown-grid my-5" aria-label="Countdown to the wedding">
      {timeBlocks.map((block, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="countdown-block">
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
            <span className="font-serif text-2xl sm:text-4xl font-bold text-gold-gradient tracking-tight tabular-nums">
              {String(block.value).padStart(2, '0')}
            </span>
          </div>
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-gold-300/80 mt-2 font-sans">
            {block.label}
          </span>
        </div>
      ))}
    </div>
  );
}
