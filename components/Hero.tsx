'use client';

import { useEffect, useState } from 'react';
import VitrineCanvas from './VitrineCanvas';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const [statusText, setStatusText] = useState('Checking hours');
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const HOURS = [
      { d: 'Sunday', o: 10, c: 16 },
      { d: 'Monday', o: 9, c: 19 },
      { d: 'Tuesday', o: 9, c: 19 },
      { d: 'Wednesday', o: 9, c: 19 },
      { d: 'Thursday', o: 9, c: 19 },
      { d: 'Friday', o: 9, c: 19 },
      { d: 'Saturday', o: 9, c: 19 },
    ];

    const fmt = (h: number) => {
      const s = h % 12 || 12;
      return s + (h < 12 ? 'am' : 'pm');
    };

    const now = new Date();
    const curDay = now.getDay();
    const curHour = now.getHours();

    const todayRule = HOURS[curDay];
    const open = curHour >= todayRule.o && curHour < todayRule.c;
    setIsOpen(open);

    if (open) {
      setStatusText(`Open today · until ${fmt(todayRule.c)}`);
    } else {
      setStatusText(`Closed · opens ${fmt(todayRule.o)}`);
    }
  }, []);

  const starsSvg = (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
    </svg>
  );

  return (
    <section className="hero" aria-label="Introduction">
      <VitrineCanvas />
      <div className="hero-glow" aria-hidden="true"></div>

      <div className="hero-inner wrap">
        <div className="hero-grid">
          <div>
            <p className="eyebrow" data-fade>
              Henrietta Street · Cheltenham · GL50
            </p>
            <h1 className="display d-1">
              <span className="mask">
                <span>A proper cut,</span>
              </span>
              <span className="mask l2">
                <span>
                  no <em className="italic">rushing</em>.
                </span>
              </span>
            </h1>
            <p className="hero-sub" data-fade>
              Skin fades, beard work and hot-towel shaves on Henrietta Street.
              Walk in when you can, book when you can&rsquo;t — and nobody gets
              hurried out of the chair.
            </p>
            <div className="hero-cta" data-fade>
              <button
                className="btn btn-solid btn-lg js-book"
                data-cursor="skip"
                onClick={() => onOpenBooking()}
              >
                <span>Book an appointment</span>
              </button>
              <a className="btn btn-ghost btn-lg" href="#menu-sec">
                <span>Treatment menu</span>
              </a>
            </div>
          </div>

          <aside className="hero-side" data-fade>
            <div>
              <div className="hero-rating">
                <span className="score">5.0</span>
                <div>
                  <div className="stars" aria-hidden="true">
                    {starsSvg}
                    {starsSvg}
                    {starsSvg}
                    {starsSvg}
                    {starsSvg}
                  </div>
                  <p className="small-caps" style={{ margin: '8px 0 0' }}>
                    134 Google reviews
                  </p>
                </div>
              </div>
            </div>
            <dl className="hero-meta">
              <div>
                <dt>Today</dt>
                <dd>
                  <span
                    className={`status ${isOpen ? 'open' : ''}`}
                    id="statusHero"
                  >
                    <i></i>
                    <span>{statusText}</span>
                  </span>
                </dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>10 Henrietta St, Cheltenham GL50 4AA</dd>
              </div>
              <div>
                <dt>Call</dt>
                <dd>
                  <a href="tel:+447456788274">07456 788274</a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span className="track">
          <i></i>
        </span>{' '}
        Scroll
      </div>
    </section>
  );
}
