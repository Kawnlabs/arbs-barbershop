'use client';

import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isFine || isReduced) return;

    const dot = dotRef.current;
    const label = labelRef.current;
    if (!dot || !label) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const loop = () => {
      x = lerp(x, tx, 0.18);
      y = lerp(y, ty, 0.18);
      const transformStr = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      dot.style.transform = transformStr;
      label.style.transform = transformStr;
      animId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    animId = requestAnimationFrame(loop);

    const onMouseEnter = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      if (el.dataset.cursor === 'skip') return;
      const isView = el.dataset.cursor === 'view';
      dot.classList.add('is-lg');
      if (isView) {
        label.style.opacity = '1';
      }
    };

    const onMouseLeave = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      if (el.dataset.cursor === 'skip') return;
      dot.classList.remove('is-lg');
      label.style.opacity = '0';
    };

    const attachListeners = () => {
      const interactables = document.querySelectorAll('a, button');
      interactables.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnter, { passive: true });
        el.addEventListener('mouseleave', onMouseLeave, { passive: true });
      });
    };

    attachListeners();
    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={dotRef}></div>
      <div className="cursor-label" ref={labelRef}>
        VIEW
      </div>
    </>
  );
}
