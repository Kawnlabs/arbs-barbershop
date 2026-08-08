'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const w = track.scrollWidth / 2;
    const anim = gsap.to(track, {
      x: -w,
      duration: 38,
      ease: 'none',
      repeat: -1,
    });

    return () => {
      anim.kill();
    };
  }, []);

  const marqueeContent = (
    <>
      <span>Skin fades</span>
      <span>Beard work</span>
      <span>Hot towel shaves</span>
      <span>Cut throat</span>
      <span>Shape ups</span>
      <span>Clipper cuts</span>
      <span>Threading</span>
      <span>Kids cuts</span>
      <span>OAP rates</span>
      <span>Full service</span>
    </>
  );

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" id="marquee" ref={trackRef}>
        {marqueeContent}
        {marqueeContent}
      </div>
    </div>
  );
}
