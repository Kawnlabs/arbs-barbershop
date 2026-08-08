'use client';

import { useState } from 'react';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="foot">
      <div className="wrap">
        <h2 className="foot-word" data-fade>
          A<i>r</i>b&apos;s
        </h2>
        <div className="foot-grid">
          <div>
            <h4>The salon</h4>
            <ul>
              <li>10 Henrietta St</li>
              <li>Cheltenham GL50 4AA</li>
              <li>
                <a href="tel:+447456788274">07456 788274</a>
              </li>
              <li>
                <span className="status open" id="statusFoot">
                  <i></i>
                  <span>Walk-ins &amp; bookings</span>
                </span>
              </li>
            </ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <a href="#story">The salon</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#gallery">Recent work</a>
              </li>
              <li>
                <a href="#menu-sec">Treatment menu</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Booking</h4>
            <ul>
              <li>
                <a href="#" className="js-book">
                  Book online
                </a>
              </li>
              <li>
                <a href="#visit">Opening hours</a>
              </li>
              <li>Deposits &amp; cancellations</li>
              <li>Gift vouchers</li>
            </ul>
          </div>
          <div>
            <h4>Chair notes</h4>
            <p style={{ color: 'var(--muted)', fontSize: '.88rem', margin: '0 0 18px' }}>
              Rare emails — bank holiday hours and the odd offer. Nothing else.
            </p>
            <form className="sub-form" id="subForm" onSubmit={handleSubscribe}>
              <label htmlFor="subEmail" style={{ position: 'absolute', left: '-9999px' }}>
                Email address
              </label>
              <input
                id="subEmail"
                className="sub-in"
                type="email"
                placeholder="Email address"
                required
              />
              <button type="submit">Join</button>
            </form>
            <p
              id="subMsg"
              style={{
                fontSize: '.7rem',
                color: 'var(--champagne)',
                marginTop: '10px',
                opacity: subscribed ? 1 : 0,
              }}
            >
              Added — demo only, nothing was sent.
            </p>
          </div>
        </div>
        <div className="foot-base">
          <span>
            © <span id="yr">{new Date().getFullYear()}</span> Arb&apos;s Barbershop · Cheltenham, Cheltenham
          </span>
          <span>Demonstration site · Placeholder imagery and prices</span>
        </div>
      </div>
    </footer>
  );
}
