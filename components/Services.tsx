'use client';

import Image from 'next/image';

interface ServicesProps {
  onOpenBooking: (options: { svc: string; label: string; dur: string }) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const servicesList = [
    {
      id: 'skin-fade',
      svc: 'Skin Fade & Style',
      label: '£15',
      dur: '30 min',
      price: '£15',
      image: '/images/service-beards.jpg',
      alt: 'Skin Fade at Arb\'s',
      desc: 'Zero fade or foil razor, blended seamlessly, styled with matte clay or pomade.',
      num: '01',
    },
    {
      id: 'normal-cut',
      svc: 'Normal Cut',
      label: '£12',
      dur: '30 min',
      price: '£12',
      image: '/images/service-cuts.jpg',
      alt: 'Normal Cut at Arb\'s',
      desc: 'Scissor cut or clipper trim, squared or tapered neck, styled with oil or tonic.',
      num: '02',
    },
    {
      id: 'skin-fade-beard',
      svc: 'Skin Fade & Beard',
      label: '£20',
      dur: '45 min',
      price: '£20',
      image: '/images/service-grooming.jpg',
      alt: 'Skin Fade & Beard',
      desc: 'Full skin fade plus complete beard shape, cheeks lined, oils massaged in.',
      num: '03',
    },
    {
      id: 'full-service',
      svc: 'Full Service',
      label: '£30',
      dur: '60 min',
      price: '£30',
      image: '/images/service-kids.jpg',
      alt: 'Full Service',
      desc: 'Cut, skin fade, beard sculpt, hot-towel wet shave, scalp massage & tonic.',
      num: '04',
    },
  ];

  return (
    <section
      className="section wrap"
      id="services"
      aria-labelledby="svc-h"
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '24px',
          flexWrap: 'wrap',
          marginBottom: '52px',
        }}
      >
        <div>
          <p className="eyebrow" data-fade>
            Signature menu
          </p>
          <h2
            className="display d-2"
            id="svc-h"
            style={{ marginTop: '22px' }}
          >
            <span className="mask">
              <span>Five-star cuts.</span>
            </span>
            <span className="mask">
              <span>
                No <em className="italic">Rush</em>.
              </span>
            </span>
          </h2>
        </div>
        <a
          className="btn btn-ghost"
          href="#menu-sec"
          data-fade
        >
          <span>Full menu &amp; rates &rarr;</span>
        </a>
      </div>

      <div className="svc-list" id="svcList">
        {servicesList.map((s) => (
          <button
            key={s.id}
            type="button"
            className="svc js-book"
            data-svc={s.svc}
            data-label={s.label}
            data-dur={s.dur}
            onClick={() =>
              onOpenBooking({ svc: s.svc, label: s.label, dur: s.dur })
            }
          >
            <div className="svc-thumb">
              <div className="frame">
                <Image
                  src={s.image}
                  alt={s.alt}
                  width={600}
                  height={375}
                />
              </div>
            </div>
            <span className="svc-n">{s.num}</span>
            <h3 className="svc-t">{s.svc}</h3>
            <p className="svc-d">{s.desc}</p>
            <div className="svc-p">
              <b>{s.price}</b>
              <small style={{ display: 'block', color: 'var(--muted)' }}>
                {s.dur}
              </small>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
