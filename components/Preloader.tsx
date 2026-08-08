'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = loaderRef.current;
    const count = countRef.current;
    const bar = barRef.current;
    const mark = markRef.current;

    if (!el || !count || !bar || !mark) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const finish = () => {
      el.style.display = 'none';
      document.body.style.overflow = '';
      if (onComplete) onComplete();
    };

    if (prefersReducedMotion) {
      finish();
      return;
    }

    document.body.style.overflow = 'hidden';

    const obj = { v: 0 };
    const tl = gsap.timeline();

    tl.to(obj, {
      v: 100,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        const n = Math.round(obj.v);
        if (count) count.textContent = (n < 10 ? '0' : '') + n;
        if (bar) bar.style.width = n + '%';
      },
    })
      .to(
        [mark, count],
        {
          yPercent: -110,
          duration: 0.8,
          ease: 'expo.inOut',
          stagger: 0.06,
        },
        '+=0.1'
      )
      .to(
        el,
        {
          yPercent: -100,
          duration: 1.0,
          ease: 'expo.inOut',
          onComplete: finish,
        },
        '-=0.45'
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div id="loader" ref={loaderRef} aria-hidden="true">
      <div className="l-mark" ref={markRef}>
        A<i>r</i>b&apos;s
      </div>
      <div className="l-count" ref={countRef}>
        00
      </div>
      <div className="l-bar">
        <span ref={barRef}></span>
      </div>
    </div>
  );
}
