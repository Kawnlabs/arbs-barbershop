'use client';

import Image from 'next/image';

interface BookingBandProps {
  onOpenBooking: () => void;
}

export default function BookingBand({ onOpenBooking }: BookingBandProps) {
  return (
    <section className="band" aria-label="Book now">
      <div className="frame">
        <Image
          src="/images/hero-inside.jpg"
          alt=""
          width={1200}
          height={600}
        />
      </div>
      <div className="wrap band-in">
        <p className="eyebrow" style={{ color: 'var(--champagne)' }}>
          Walk in or book ahead
        </p>
        <h2 className="display d-1" style={{ marginTop: '18px' }}>
          <span className="mask">
            <span>Ready when</span>
          </span>
          <span className="mask">
            <span>
              you <em className="italic">are</em>.
            </span>
          </span>
        </h2>
        <p className="band-sub">
          If the door is unlocked, the chair is open. If you&rsquo;d rather not
          chance a wait, pick a slot and we&rsquo;ll have the chair ready.
        </p>
        <div className="band-cta">
          <button
            className="btn btn-solid btn-lg js-book"
            data-cursor="skip"
            onClick={() => onOpenBooking()}
          >
            <span>Book an appointment</span>
          </button>
          <a className="btn btn-ghost btn-lg" href="tel:+447456788274">
            <span>Call 07456 788274</span>
          </a>
        </div>
      </div>
    </section>
  );
}
