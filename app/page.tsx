'use client';

import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Preloader from '@/components/Preloader';
import Cursor from '@/components/Cursor';
import Navbar from '@/components/Navbar';
import MobileMenu from '@/components/MobileMenu';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Story from '@/components/Story';
import Services from '@/components/Services';
import FeaturedRail from '@/components/FeaturedRail';
import Gallery from '@/components/Gallery';
import Team from '@/components/Team';
import Reviews from '@/components/Reviews';
import PriceMenu from '@/components/PriceMenu';
import BookingBand from '@/components/BookingBand';
import VisitHours from '@/components/VisitHours';
import LightboxModal from '@/components/LightboxModal';
import BookingModal from '@/components/BookingModal';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    src: string;
    alt: string;
  }>({
    isOpen: false,
    src: '',
    alt: '',
  });
  const [booking, setBooking] = useState<{
    isOpen: boolean;
    svc?: string;
    label?: string;
    dur?: string;
  }>({
    isOpen: false,
  });

  const handleOpenBooking = (options?: {
    svc?: string;
    label?: string;
    dur?: string;
  }) => {
    setBooking({
      isOpen: true,
      svc: options?.svc,
      label: options?.label,
      dur: options?.dur,
    });
  };

  const handleOpenLightbox = (src: string, alt: string) => {
    setLightbox({ isOpen: true, src, alt });
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.config({
      limitCallbacks: true,
      autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
    });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.documentElement.classList.add('no-motion');
      return;
    }

    // Lenis Smooth Scroll with low-overhead settings
    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (t: number) => {
      lenis.raf(t * 1000);
    };

    gsap.ticker.add(tickerCb);
    // Enable lagSmoothing so frame drops on low-end CPUs recover smoothly without hitching
    gsap.ticker.lagSmoothing(500, 33);
    document.documentElement.classList.add('lenis');

    // Scroll Reveals
    const initScrollTriggers = () => {
      // Headline masks
      document.querySelectorAll('.mask > span').forEach((s) => {
        if (s.closest('.hero')) return;
        gsap.set(s, { yPercent: 108 });
        ScrollTrigger.create({
          trigger: s,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(s, { yPercent: 0, duration: 1.15, ease: 'expo.out' });
          },
        });
      });

      // Data fades
      document.querySelectorAll('[data-fade]').forEach((n) => {
        if (n.closest('.hero')) return;
        gsap.set(n, { y: 26 });
        ScrollTrigger.create({
          trigger: n,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            gsap.to(n, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' });
          },
        });
      });

      // Image reveals
      document.querySelectorAll('.reveal-img').forEach((f) => {
        ScrollTrigger.create({
          trigger: f,
          start: 'top 86%',
          once: true,
          onEnter: () => {
            gsap.to(f, {
              clipPath: 'inset(0 0 0% 0)',
              duration: 1.35,
              ease: 'expo.out',
            });
            const img = f.querySelector('img');
            if (img) {
              gsap.fromTo(
                img,
                { scale: 1.16 },
                { scale: 1, duration: 1.8, ease: 'expo.out' }
              );
            }
          },
        });
      });

      // Parallax elements
      document.querySelectorAll('[data-parallax]').forEach((el) => {
        const amt = parseFloat((el as HTMLElement).dataset.parallax || '0.06');
        gsap.to(el, {
          yPercent: -amt * 100,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      // Hero drift
      const heroInner = document.querySelector('.hero-inner');
      if (heroInner) {
        gsap.to(heroInner, {
          yPercent: -14,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    };

    setTimeout(() => {
      initScrollTriggers();
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const handlePreloaderComplete = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      document.querySelectorAll('[data-fade]').forEach((n) => {
        (n as HTMLElement).style.opacity = '1';
      });
      return;
    }

    gsap.set('.hero h1 .mask > span', { yPercent: 108 });
    gsap.set(['.hero-sub', '.hero-cta', '.hero-side'], { y: 22 });

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.nav', { yPercent: -100, opacity: 0, duration: 1 })
      .to('.hero h1 .mask > span', { yPercent: 0, duration: 1.35, stagger: 0.09 }, '-=0.75')
      .to('.hero .eyebrow', { opacity: 1, duration: 0.8 }, '-=1.1')
      .to('.hero-sub', { opacity: 1, y: 0, duration: 1 }, '-=0.9')
      .to('.hero-cta', { opacity: 1, y: 0, duration: 1 }, '-=0.85')
      .to('.hero-side', { opacity: 1, y: 0, duration: 1 }, '-=0.85')
      .to('.scroll-cue', { opacity: 1, duration: 0.6 }, '-=0.6');
  };

  return (
    <main id="main">
      <span id="top"></span>
      <div className="grain" aria-hidden="true" />
      <Preloader onComplete={handlePreloaderComplete} />
      <Cursor />

      <a
        href="#main"
        className="btn"
        style={{ position: 'absolute', left: '-9999px', top: 0, zIndex: 10001 }}
        onFocus={(e) => {
          e.currentTarget.style.left = '16px';
          e.currentTarget.style.top = '16px';
        }}
        onBlur={(e) => {
          e.currentTarget.style.left = '-9999px';
        }}
      >
        <span>Skip to content</span>
      </a>

      <Navbar
        onOpenBooking={handleOpenBooking}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenBooking={() => handleOpenBooking()}
      />

      <Hero onOpenBooking={handleOpenBooking} />
      <Marquee />
      <Story />
      <Services onOpenBooking={handleOpenBooking} />
      <FeaturedRail />
      <Gallery onOpenLightbox={handleOpenLightbox} />
      <Team />
      <Reviews />
      <PriceMenu onOpenBooking={handleOpenBooking} />
      <BookingBand onOpenBooking={handleOpenBooking} />
      <VisitHours />
      <Footer />
      <MobileBar onOpenBooking={handleOpenBooking} />

      <LightboxModal
        isOpen={lightbox.isOpen}
        src={lightbox.src}
        alt={lightbox.alt}
        onClose={() => setLightbox({ isOpen: false, src: '', alt: '' })}
      />

      <BookingModal
        isOpen={booking.isOpen}
        initialSvc={booking.svc}
        initialLabel={booking.label}
        initialDur={booking.dur}
        onClose={() => setBooking({ isOpen: false })}
      />
    </main>
  );
}
