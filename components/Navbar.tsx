'use client';

import { useEffect, useState } from 'react';

interface NavbarProps {
  onOpenBooking: (options?: { svc?: string; label?: string; dur?: string }) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

export default function Navbar({
  onOpenBooking,
  isMenuOpen,
  setIsMenuOpen,
}: NavbarProps) {
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsStuck(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`nav ${isStuck ? 'is-stuck' : ''}`} id="nav">
      <a className="brand" href="#top" aria-label="Arb's Barbershop, home">
        <span className="mark">
          A<i>r</i>b&apos;s
        </span>
        <span className="sub">Barbershop · GL50</span>
      </a>
      <nav aria-label="Primary">
        <ul className="nav-links">
          <li>
            <a href="#story">Salon</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#gallery">Work</a>
          </li>
          <li>
            <a href="#team">Team</a>
          </li>
          <li>
            <a href="#menu-sec">Prices</a>
          </li>
          <li>
            <a href="#visit">Visit</a>
          </li>
        </ul>
      </nav>
      <div className="nav-right">
        <a className="nav-tel" href="tel:+447456788274">
          07456 788274
        </a>
        <button
          className="btn js-book"
          data-cursor="skip"
          onClick={() => onOpenBooking()}
        >
          <span>Book</span>
        </button>
        <button
          className="burger"
          id="burger"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i></i>
          <i></i>
        </button>
      </div>
    </header>
  );
}
