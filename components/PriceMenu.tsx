'use client';

import { useState } from 'react';

interface PriceMenuProps {
  onOpenBooking: (options: { svc: string; label: string; dur: string }) => void;
}

export default function PriceMenu({ onOpenBooking }: PriceMenuProps) {
  const [activeTab, setActiveTab] = useState('p1');

  const categories = [
    { id: 'p1', label: 'Cuts & fades' },
    { id: 'p2', label: 'Beard & shave' },
    { id: 'p3', label: 'Combos' },
    { id: 'p4', label: 'Kids & OAP' },
  ];

  const priceData: Record<
    string,
    Array<{
      svc: string;
      label: string;
      dur: string;
      price: string;
      desc: string;
    }>
  > = {
    p1: [
      {
        svc: 'Normal Cut',
        label: '£12',
        dur: '30 min',
        price: '£12',
        desc: 'Scissor cut or clipper trim, neck line tapered, styled finish.',
      },
      {
        svc: 'Skin Fade',
        label: '£15',
        dur: '30 min',
        price: '£15',
        desc: 'Foil razor or zero fade, blended high/mid/low, styled top.',
      },
      {
        svc: 'Restyle Cut',
        label: '£18',
        dur: '45 min',
        price: '£18',
        desc: 'Longer hair to short, or complete change of shape and style.',
      },
      {
        svc: 'Clipper Cut All Over',
        label: '£10',
        dur: '20 min',
        price: '£10',
        desc: 'Single grade all over with clean neck taper and edges.',
      },
    ],
    p2: [
      {
        svc: 'Beard Trim & Shape',
        label: '£8',
        dur: '20 min',
        price: '£8',
        desc: 'Clipper reduction, scissor shaping, cheek line cleanup.',
      },
      {
        svc: 'Beard Trim & Razor Line',
        label: '£12',
        dur: '25 min',
        price: '£12',
        desc: 'Full beard sculpt, cut-throat cheek lining, hot oil treatment.',
      },
      {
        svc: 'Hot Towel Wet Shave',
        label: '£10',
        dur: '30 min',
        price: '£10',
        desc: 'Full face cut-throat shave, hot wrap, cold towel, balm finish.',
      },
    ],
    p3: [
      {
        svc: 'Normal Cut & Beard Trim',
        label: '£18',
        dur: '40 min',
        price: '£18',
        desc: 'Standard haircut paired with full beard shaping.',
      },
      {
        svc: 'Skin Fade & Beard Sculpt',
        label: '£20',
        dur: '45 min',
        price: '£20',
        desc: 'Skin fade plus razor-lined beard sculpt and hot oil.',
      },
      {
        svc: 'Full Service',
        label: '£30',
        dur: '60 min',
        price: '£30',
        desc: 'Skin fade, beard sculpt, hot towel wet shave & scalp tonic.',
      },
    ],
    p4: [
      {
        svc: 'Kids Cut (Under 10)',
        label: '£10',
        dur: '20 min',
        price: '£10',
        desc: 'Patient, proper haircut for young gents under 10.',
      },
      {
        svc: 'OAP Haircut (65+)',
        label: '£9',
        dur: '20 min',
        price: '£9',
        desc: 'Discounted rate for senior gents, Monday to Thursday.',
      },
      {
        svc: 'Father & Son',
        label: '£20',
        dur: '45 min',
        price: '£20',
        desc: 'Two cuts together — one adult normal cut, one kids cut.',
      },
    ],
  };

  return (
    <section className="section wrap" id="menu-sec" aria-labelledby="prices-h">
      <div style={{ marginBottom: '44px' }}>
        <p className="eyebrow" data-fade>
          Prices
        </p>
        <h2
          className="display d-2"
          id="prices-h"
          style={{ marginTop: '22px' }}
        >
          <span className="mask">
            <span>Straightforward.</span>
          </span>
          <span className="mask">
            <span>
              No <em className="italic">surprises</em>.
            </span>
          </span>
        </h2>
      </div>

      <div className="tabs" id="tabs" role="tablist">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`tab ${activeTab === cat.id ? 'on' : ''}`}
            role="tab"
            aria-selected={activeTab === cat.id}
            data-panel={cat.id}
            onClick={() => setActiveTab(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="price-panels">
        {categories.map((cat) => (
          <div
            key={cat.id}
            id={cat.id}
            className={`panel ${activeTab === cat.id ? 'on' : ''}`}
            role="tabpanel"
            style={{ display: activeTab === cat.id ? 'grid' : 'none' }}
          >
            {priceData[cat.id]?.map((item, i) => (
              <button
                key={i}
                type="button"
                className="price-row js-book"
                data-svc={item.svc}
                data-label={item.label}
                data-dur={item.dur}
                onClick={() =>
                  onOpenBooking({
                    svc: item.svc,
                    label: item.label,
                    dur: item.dur,
                  })
                }
              >
                <div>
                  <span className="p-name">{item.svc}</span>
                  <p className="desc">{item.desc}</p>
                </div>
                <div className="amt">
                  {item.price}
                  <small>{item.dur}</small>
                </div>
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="menu-note" data-fade>
        <span>*</span>
        <span>
          Cash or card accepted in shop. Prices fixed since 2024 — no peak or
          weekend surcharges.
        </span>
      </div>
    </section>
  );
}
