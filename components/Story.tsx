'use client';

import Image from 'next/image';

export default function Story() {
  return (
    <section className="section wrap" id="story" aria-labelledby="story-h">
      <div className="story-grid">
        <div className="story-media" data-parallax="0.08">
          <div className="frame reveal-img">
            <Image
              src="/images/team-arb.jpg"
              alt="Inside Arb's Barbershop"
              width={1000}
              height={1250}
            />
            <span className="f-cap">The shop — Henrietta St</span>
          </div>
          <div className="story-badge" data-fade>
            <b>5.0</b>
            <span>
              from 134
              <br />
              Google reviews
            </span>
          </div>
        </div>

        <div className="story-body">
          <p className="eyebrow" data-fade>
            The salon
          </p>
          <h2
            className="display d-2"
            id="story-h"
            style={{ marginTop: '26px' }}
          >
            <span className="mask">
              <span>Twelve pounds,</span>
            </span>
            <span className="mask">
              <span>
                and all the <em className="italic">time</em>
              </span>
            </span>
            <span className="mask">
              <span>it takes.</span>
            </span>
          </h2>
          <div data-fade>
            <p className="lede" style={{ marginTop: '34px' }}>
              Arb&rsquo;s sits on Henrietta Street, five minutes off the
              Promenade, and has built a five-star record across 134 reviews
              doing one thing properly: cutting hair without watching the clock.
            </p>
            <p className="lede">
              The prices are what they are — twelve pounds for a normal cut,
              fifteen for a skin fade — and they haven&rsquo;t been dressed up.
              What you get for it is a barber who takes the time to get the line
              right, checks it twice, and sends you out with the shape you
              actually asked for.
            </p>
            <blockquote className="pull">
              Nobody gets rushed. That&rsquo;s the whole business, and
              it&rsquo;s why people come back.
            </blockquote>
            <p className="lede">
              Walk-ins are welcome and always have been. The booking system
              exists for the people who&rsquo;d rather not stand about — not to
              keep anyone out.
            </p>
            <div className="signoff">
              <span className="sig">Arb</span>
              <span className="small-caps">Owner &amp; Master Barber</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
