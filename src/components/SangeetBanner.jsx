import React, { useRef, useState } from 'react';
import { Music2, Sparkles } from 'lucide-react';
import sangeetArt from '../assets/sangeet-night-portrait-v2.jpg';
import SectionReveal from './SectionReveal';

export default function SangeetBanner() {
  const [alive, setAlive] = useState(false);
  const imageRef = useRef(null);
  const move = (event) => {
    if (!imageRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - .5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - .5) * 8;
    imageRef.current.style.transform = `scale(1.06) translate(${x}px, ${y}px)`;
  };
  return <SectionReveal><section className={`sangeet-banner ${alive?'is-alive':''}`} onPointerMove={move} onPointerLeave={()=>{if(imageRef.current)imageRef.current.style.transform=''}}>
    <img ref={imageRef} src={sangeetArt} alt="Hand-painted Sangeet night with a South Indian couple dancing"/>
    <div className="sangeet-wash"/><div className="sangeet-fireflies" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i}/>)}</div>
    <div className="sangeet-copy"><p><Music2/>An evening in rhythm</p><h2>Sangeet<br/><em>under the stars</em></h2><span>Dance • Music • Moonlight • Togetherness</span><button onClick={()=>setAlive(!alive)} aria-pressed={alive}><Sparkles/>{alive?'Quiet the fireflies':'Wake the fireflies'}</button></div>
  </section></SectionReveal>;
}
