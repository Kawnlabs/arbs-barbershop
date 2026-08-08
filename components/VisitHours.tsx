'use client';

import { useEffect, useState } from 'react';

export default function VisitHours() {
  const [schedule, setSchedule] = useState<
    Array<{ day: string; hours: string; isToday: boolean }>
  >([]);
  const [statusText, setStatusText] = useState('Checking hours');
  const [isOpenNow, setIsOpenNow] = useState(true);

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
    setIsOpenNow(open);

    if (open) {
      setStatusText(`Open today · until ${fmt(todayRule.c)}`);
    } else {
      setStatusText(`Closed · opens ${fmt(todayRule.o)}`);
    }

    const list = HOURS.map((item, idx) => ({
      day: item.d,
      hours: `${fmt(item.o)} – ${fmt(item.c)}`,
      isToday: idx === curDay,
    }));

    setSchedule(list);
  }, []);

  return (
    <section className="section wrap" id="visit" aria-labelledby="visit-h">
      <div className="visit">
        <div>
          <p className="eyebrow" data-fade>
            Visit
          </p>
          <h2
            className="display d-2"
            id="visit-h"
            style={{ marginTop: '22px' }}
          >
            <span className="mask">
              <span>Henrietta Street,</span>
            </span>
            <span className="mask">
              <span>
                <em className="italic">Cheltenham</em>.
              </span>
            </span>
          </h2>
          <p className="lede" style={{ marginTop: '30px' }} data-fade>
            Five minutes off the Promenade, right opposite the Portland Street
            car park. Pay-and-display parking right outside the door.
          </p>

          <div className="hours" id="hoursList" data-fade>
            {schedule.map((item, idx) => (
              <div key={idx} className={item.isToday ? 'today' : ''}>
                <span className="day">{item.day}</span>
                <span className="hrs">{item.hours}</span>
              </div>
            ))}
          </div>

          <p style={{ marginTop: '16px' }} data-fade>
            <span
              className={`status ${isOpenNow ? 'open' : ''}`}
              id="statusVisit"
            >
              <i></i>
              <span>{statusText}</span>
            </span>
          </p>

          <dl className="contact-grid" data-fade>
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
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:hello@arbsbarbershop.co.uk">
                  hello@arbsbarbershop.co.uk
                </a>
              </dd>
            </div>
            <div>
              <dt>Transport</dt>
              <dd>Henrietta St · 5 min from Promenade · Buses D, E, 94</dd>
            </div>
            <div>
              <dt>Access</dt>
              <dd>Walk-ins welcome · Card &amp; cash</dd>
            </div>
          </dl>
        </div>

        <div className="map" data-fade>
          <svg viewBox="0 0 600 600" aria-hidden="true">
            <defs>
              <pattern
                id="blocks"
                width="120"
                height="120"
                patternUnits="userSpaceOnUse"
              >
                <rect width="120" height="120" fill="none" />
                <rect
                  x="14"
                  y="14"
                  width="86"
                  height="86"
                  fill="rgba(239,233,224,.022)"
                />
              </pattern>
            </defs>
            <rect width="600" height="600" fill="url(#blocks)" />
            <g stroke="rgba(239,233,224,.10)" strokeWidth="1" fill="none">
              <path d="M0 180 H600 M0 300 H600 M0 430 H600 M140 0 V600 M300 0 V600 M455 0 V600" />
            </g>
            <path
              d="M-20 470 C160 400 300 330 620 250"
              stroke="rgba(200,169,126,.42)"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M300 0 V600"
              stroke="rgba(200,169,126,.22)"
              strokeWidth="6"
              fill="none"
            />
            <text
              x="316"
              y="90"
              fill="rgba(239,233,224,.30)"
              fontSize="13"
              letterSpacing="4"
              fontFamily="Jost, sans-serif"
            >
              HENRIETTA ST
            </text>
            <text
              x="24"
              y="170"
              fill="rgba(239,233,224,.22)"
              fontSize="12"
              letterSpacing="4"
              fontFamily="Jost, sans-serif"
            >
              SWINDON RD
            </text>
            <text
              x="24"
              y="420"
              fill="rgba(239,233,224,.22)"
              fontSize="12"
              letterSpacing="4"
              fontFamily="Jost, sans-serif"
            >
              ST PAUL&apos;S RD
            </text>
          </svg>
          <div className="pin">
            <span className="dot"></span>
            <b>Arb&apos;s Barbershop</b>
          </div>
          <div className="map-foot">
            <span className="small-caps">GL50 4AA</span>
            <a
              className="small-caps"
              style={{ color: 'var(--champagne)' }}
              href="https://maps.google.com/?q=10+Henrietta+St+Cheltenham+GL50+4AA"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
