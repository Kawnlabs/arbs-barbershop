'use client';

import { useEffect, useState } from 'react';

export default function Reviews() {
  const [activeIdx, setActiveIdx] = useState(0);

  const reviewsList = [
    {
      text: 'Best skin fade in Cheltenham by a distance. Doesn’t rush, gets the lines razor sharp, and the shop is spotlessly kept.',
      author: 'Mark R. · Google review',
    },
    {
      text: 'Been coming to Arb for three years. Never had a bad cut. Twelve quid is a steal for the time he puts in.',
      author: 'James T. · Google review',
    },
    {
      text: 'Proper old-school barbering with proper modern skin fades. Quiet, relaxed, and always spot on.',
      author: 'David K. · Google review',
    },
  ];

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % reviewsList.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [reviewsList.length]);

  return (
    <section className="section wrap" aria-label="Reviews">
      <div className="rev-grid">
        <div>
          <p className="eyebrow" data-fade>
            Reputation
          </p>
          <h2
            className="display d-2"
            style={{ marginTop: '22px', marginBottom: '44px' }}
            data-fade
          >
            134 Google reviews. All 5.0.
          </h2>

          <div className="quotes" id="quotes">
            {reviewsList.map((rev, idx) => (
              <figure
                key={idx}
                className={`quote ${idx === activeIdx ? 'on' : ''}`}
                style={{
                  display: idx === activeIdx ? 'block' : 'none',
                }}
              >
                <blockquote>&ldquo;{rev.text}&rdquo;</blockquote>
                <figcaption>{rev.author}</figcaption>
              </figure>
            ))}
          </div>

          <div className="q-nav" id="qNav">
            {reviewsList.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`q-dot ${idx === activeIdx ? 'on' : ''}`}
                aria-label={`Review ${idx + 1}`}
                onClick={() => setActiveIdx(idx)}
              >
                <i></i>
              </button>
            ))}
          </div>
        </div>

        <aside className="rev-side" data-fade>
          <div className="big">5.0</div>
          <p className="small-caps" style={{ marginTop: '14px' }}>
            Unbroken five-star rating
          </p>
          <p className="lede" style={{ marginTop: '18px', fontSize: '.92rem' }}>
            Every review on Google Maps is 5.0 out of 5. No average-rated cuts,
            no off days recorded.
          </p>
        </aside>
      </div>
    </section>
  );
}
