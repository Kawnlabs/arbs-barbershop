'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function FeaturedRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const [prevDisabled, setPrevDisabled] = useState(true);
  const [nextDisabled, setNextDisabled] = useState(false);

  const cards = [
    {
      tag: 'Skin fade',
      title: 'Skin fade & shape up',
      meta: '30 min',
      desc: 'Mid taper fade with foil razor finish and clean cheek lines.',
      image: '/images/gallery-1.jpg',
      alt: 'Mid Taper Fade at Arb',
    },
    {
      tag: 'Beard work',
      title: 'Beard sculpt & razor line',
      meta: '20 min',
      desc: 'Cheeks lined with cut-throat, hot oil treatment, moustaches trimmed.',
      image: '/images/gallery-2.jpg',
      alt: 'Low Taper and Beard at Arb',
    },
    {
      tag: 'Textured crop',
      title: 'Textured crop',
      meta: '30 min',
      desc: 'Scissor top work, low fade, matte clay texturising finish.',
      image: '/images/gallery-3.jpg',
      alt: 'Skin Fade at Arb',
    },
    {
      tag: 'Scissor cut',
      title: 'Classic scissor cut',
      meta: '30 min',
      desc: 'Tapered neck, side part, natural shine finish with comb work.',
      image: '/images/gallery-4.jpg',
      alt: 'Slick Back and Taper at Arb',
    },
    {
      tag: 'Wet shave',
      title: 'Hot towel wet shave',
      meta: '30 min',
      desc: 'Traditional cut-throat shave, hot wrap, cold towel, balm finish.',
      image: '/images/gallery-5.jpg',
      alt: 'Textured Crop at Arb',
    },
  ];

  useEffect(() => {
    const r = railRef.current;
    if (!r) return;

    const sync = () => {
      setPrevDisabled(r.scrollLeft < 8);
      setNextDisabled(r.scrollLeft > r.scrollWidth - r.clientWidth - 8);
    };

    r.addEventListener('scroll', sync, { passive: true });
    sync();

    let down = false;
    let sx = 0;
    let sl = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      down = true;
      sx = e.clientX;
      sl = r.scrollLeft;
      r.classList.add('dragging');
    };

    const onPointerUp = () => {
      down = false;
      r.classList.remove('dragging');
    };

    const onPointerMove = (e: PointerEvent) => {
      if (down) {
        r.scrollLeft = sl - (e.clientX - sx);
      }
    };

    r.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointermove', onPointerMove);

    return () => {
      r.removeEventListener('scroll', sync);
      r.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const scrollByStep = (direction: 'prev' | 'next') => {
    const r = railRef.current;
    if (!r) return;
    const firstCard = r.querySelector('.card') as HTMLElement;
    const step = firstCard ? firstCard.offsetWidth + 22 : 320;
    const left = direction === 'next' ? step : -step;
    r.scrollBy({ left, behavior: 'smooth' });
  };

  return (
    <section className="section wrap" aria-label="Recent work">
      <div className="rail-head">
        <div>
          <p className="eyebrow" data-fade>
            Selected work
          </p>
          <h2
            className="display d-2"
            style={{ marginTop: '22px' }}
            data-fade
          >
            Recent cuts from Henrietta Street
          </h2>
        </div>
        <div className="rail-nav">
          <button
            type="button"
            className="rail-btn"
            id="railPrev"
            aria-label="Previous card"
            disabled={prevDisabled}
            onClick={() => scrollByStep('prev')}
          >
            ←
          </button>
          <button
            type="button"
            className="rail-btn"
            id="railNext"
            aria-label="Next card"
            disabled={nextDisabled}
            onClick={() => scrollByStep('next')}
          >
            →
          </button>
        </div>
      </div>

      <div className="rail" id="rail" ref={railRef}>
        {cards.map((c, i) => (
          <article key={i} className="card">
            <div className="frame">
              <span className="card-tag">{c.tag}</span>
              <Image src={c.image} alt={c.alt} width={600} height={800} />
            </div>
            <div className="card-body">
              <h3>{c.title}</h3>
              <span className="meta">{c.meta}</span>
            </div>
            <p>{c.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
