import React, { useMemo } from 'react';
import rosePetal from '../assets/flower-rose-petal-v1.webp';
import chrysanthemum from '../assets/flower-chrysanthemum-v1.webp';
import jasmine from '../assets/flower-jasmine-v1.webp';
import marigold from '../assets/flower-marigold-v1.webp';

const flowerTypes = [
  { src: rosePetal, kind: 'petal', scale: .72 },
  { src: rosePetal, kind: 'petal', scale: .58 },
  { src: jasmine, kind: 'blossom', scale: .58 },
  { src: rosePetal, kind: 'petal', scale: .82 },
  { src: chrysanthemum, kind: 'blossom', scale: .62 },
  { src: rosePetal, kind: 'petal', scale: .64 },
  { src: marigold, kind: 'blossom', scale: .56 },
  { src: jasmine, kind: 'blossom', scale: .48 },
];

export default function FloatingParticles() {
  const flowers = useMemo(() => Array.from({ length: 24 }, (_, index) => ({
    id: index,
    flower: flowerTypes[index % flowerTypes.length],
    left: (index * 37 + 9) % 100,
    size: 38 + ((index * 11) % 34),
    duration: 14 + ((index * 7) % 14),
    delay: -((index * 13) % 27),
    depth: .58 + ((index * 9) % 38) / 100,
    drift: -58 + ((index * 23) % 116),
    sway: 24 + ((index * 17) % 56),
    flutter: 3.1 + ((index * 5) % 38) / 10,
    rotation: (index * 47) % 360,
    reverseSway: -(24 + ((index * 17) % 56)) * .65,
    endDrift: (-58 + ((index * 23) % 116)) * .45,
  })), []);

  const openingBurst = useMemo(() => Array.from({ length: 14 }, (_, index) => ({
    id: index,
    flower: flowerTypes[index % flowerTypes.length],
    x: -150 + ((index * 67) % 300),
    y: -170 + ((index * 83) % 120),
    rotation: -180 + ((index * 71) % 360),
    delay: (index % 5) * .045,
  })), []);

  return <div className="flower-field" aria-hidden="true">
    <div className="natural-flower-burst">
      {openingBurst.map((piece) => <img key={piece.id} src={piece.flower.src} alt="" style={{
        '--burst-x': `${piece.x}px`, '--burst-y': `${piece.y}px`, '--burst-rotation': `${piece.rotation}deg`, '--burst-delay': `${piece.delay}s`, '--flower-scale': piece.flower.scale,
      }} />)}
    </div>
    {flowers.map((piece) => <span key={piece.id} className={piece.flower.kind} style={{
      '--left': `${piece.left}%`, '--size': `${piece.size}px`, '--duration': `${piece.duration}s`, '--delay': `${piece.delay}s`, '--depth': piece.depth, '--drift': `${piece.drift}px`, '--sway': `${piece.sway}px`, '--reverse-sway': `${piece.reverseSway}px`, '--end-drift': `${piece.endDrift}px`, '--z-depth': `${(piece.depth - .7) * 120}px`, '--opacity': .48 + piece.depth * .48, '--render-scale': piece.depth * piece.flower.scale, '--flutter': `${piece.flutter}s`, '--rotation': `${piece.rotation}deg`,
    }}><img src={piece.flower.src} alt="" /></span>)}
  </div>;
}
