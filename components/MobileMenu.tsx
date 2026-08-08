'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export default function MobileMenu({
  isOpen,
  onClose,
  onOpenBooking,
}: MobileMenuProps) {
  useEffect(() => {
    const menu = document.getElementById('menu');
    if (!menu) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isOpen) {
      menu.classList.add('is-open');
      document.body.classList.add('menu-open', 'is-locked');

      if (prefersReduced) {
        menu.style.clipPath = 'inset(0 0 0% 0)';
      } else {
        gsap.timeline()
          .to(menu, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'expo.inOut' })
          .to('.m-link span', { yPercent: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, '-=0.45')
          .fromTo('.menu-foot', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.5');
      }
    } else {
      document.body.classList.remove('menu-open', 'is-locked');

      if (prefersReduced) {
        menu.style.clipPath = 'inset(0 0 100% 0)';
        menu.classList.remove('is-open');
      } else {
        gsap.timeline()
          .to('.m-link span', { yPercent: 105, duration: 0.45, stagger: 0.03, ease: 'power3.in' })
          .to(menu, {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.6,
            ease: 'expo.inOut',
            onComplete: () => {
              menu.classList.remove('is-open');
            },
          }, '-=0.2');
      }
    }
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      const el = document.querySelector(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 420);
  };

  return (
    <div
      className="menu"
      id="menu"
      role="dialog"
      aria-label="Menu"
      aria-modal="true"
    >
      <a
        className="m-link"
        href="#story"
        onClick={(e) => handleNavClick(e, '#story')}
      >
        <span>Salon</span>
      </a>
      <a
        className="m-link"
        href="#services"
        onClick={(e) => handleNavClick(e, '#services')}
      >
        <span>Services</span>
      </a>
      <a
        className="m-link"
        href="#gallery"
        onClick={(e) => handleNavClick(e, '#gallery')}
      >
        <span>Work</span>
      </a>
      <a
        className="m-link"
        href="#team"
        onClick={(e) => handleNavClick(e, '#team')}
      >
        <span>Team</span>
      </a>
      <a
        className="m-link"
        href="#menu-sec"
        onClick={(e) => handleNavClick(e, '#menu-sec')}
      >
        <span>Prices</span>
      </a>
      <a
        className="m-link"
        href="#visit"
        onClick={(e) => handleNavClick(e, '#visit')}
      >
        <span>Visit</span>
      </a>
      <div className="menu-foot">
        <div>
          <p className="small-caps" style={{ margin: '0 0 6px' }}>
            Call
          </p>
          <a href="tel:+447456788274">07456 788274</a>
        </div>
        <div>
          <p className="small-caps" style={{ margin: '0 0 6px' }}>
            Find us
          </p>
          <a
            href="https://maps.google.com/?q=10+Henrietta+St+Cheltenham+GL50+4AA"
            target="_blank"
            rel="noopener noreferrer"
          >
            10 Henrietta St, GL50 4AA
          </a>
        </div>
        <div>
          <p className="small-caps" style={{ margin: '0 0 6px' }}>
            Rated
          </p>
          <span>5.0 — 134 Google reviews</span>
        </div>
      </div>
    </div>
  );
}
