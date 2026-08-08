'use client';

import { useEffect, useState } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  initialSvc?: string;
  initialLabel?: string;
  initialDur?: string;
  onClose: () => void;
}

export default function BookingModal({
  isOpen,
  initialSvc,
  initialLabel,
  initialDur,
  onClose,
}: BookingModalProps) {
  const [svc, setSvc] = useState(initialSvc || 'Skin Fade · £15');
  const [label, setLabel] = useState(initialLabel || '£15');
  const [dur, setDur] = useState(initialDur || '30 min');
  const [name, setName] = useState('');
  const [tel, setTel] = useState('');
  const [note, setNote] = useState('');
  const [showErr, setShowErr] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [daysList, setDaysList] = useState<
    Array<{ day: string; date: number; month: string; iso: string }>
  >([]);
  const [selectedDate, setSelectedDate] = useState<{
    day: string;
    date: number;
    month: string;
    iso: string;
  }>({
    day: 'Today',
    date: new Date().getDate(),
    month: 'Aug',
    iso: new Date().toISOString(),
  });
  const [selectedTime, setSelectedTime] = useState('10:30');

  useEffect(() => {
    if (initialSvc) setSvc(initialSvc);
    if (initialLabel) setLabel(initialLabel);
    if (initialDur) setDur(initialDur);
  }, [initialSvc, initialLabel, initialDur]);

  useEffect(() => {
    const list = [];
    const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const MONTHS = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];

    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      list.push({
        day: i === 0 ? 'Today' : DAYS[d.getDay()],
        date: d.getDate(),
        month: MONTHS[d.getMonth()],
        iso: d.toISOString(),
      });
    }
    setDaysList(list);
    if (list.length > 0) {
      setSelectedDate(list[0]);
    }
  }, []);

  const chips = [
    { name: 'Skin Fade · £15', label: '£15', dur: '30 min' },
    { name: 'Normal Cut · £12', label: '£12', dur: '30 min' },
    { name: 'Skin Fade & Beard · £20', label: '£20', dur: '45 min' },
    { name: 'Full Service · £30', label: '£30', dur: '60 min' },
    { name: 'Hot Towel & Wet Shave · £10', label: '£10', dur: '30 min' },
    { name: 'Kids Under 10 · £10', label: '£10', dur: '20 min' },
  ];

  const times = [
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '12:00',
    '13:00',
    '13:30',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || tel.trim().length < 7) {
      setShowErr(true);
      return;
    }
    setShowErr(false);
    setIsDone(true);
  };

  const handleResetAndClose = () => {
    setIsDone(false);
    setName('');
    setTel('');
    setNote('');
    setShowErr(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className={`book ${isOpen ? 'on' : ''}`}
      id="book"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-h"
    >
      <div className="book-bg" id="bookBg" onClick={handleResetAndClose}></div>
      <div className="book-panel">
        <div className="book-head">
          <div>
            <p className="eyebrow">Appointment</p>
            <h2 id="book-h">Take a chair</h2>
          </div>
          <button
            id="bookClose"
            aria-label="Close booking"
            style={{
              fontSize: '.66rem',
              letterSpacing: '.2em',
              color: 'var(--bone-dim)',
            }}
            onClick={handleResetAndClose}
          >
            CLOSE ✕
          </button>
        </div>

        {!isDone ? (
          <>
            <div className="book-body" id="bookBody">
              <div className="field">
                <label id="lblSvc">Treatment</label>
                <div
                  className="chips"
                  role="group"
                  aria-labelledby="lblSvc"
                  id="bkSvc"
                >
                  {chips.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      className={`chip ${svc.includes(item.name.split(' · ')[0]) ? 'on' : ''}`}
                      data-label={item.label}
                      data-dur={item.dur}
                      onClick={() => {
                        setSvc(item.name);
                        setLabel(item.label);
                        setDur(item.dur);
                      }}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label id="lblSty">Barber</label>
                <div
                  className="chips"
                  role="group"
                  aria-labelledby="lblSty"
                  id="bkSty"
                >
                  <button className="chip on" type="button">
                    Arb — the only chair
                  </button>
                </div>
              </div>

              <div className="field">
                <label id="lblDay">Date</label>
                <div
                  className="days"
                  role="group"
                  aria-labelledby="lblDay"
                  id="bkDays"
                >
                  {daysList.map((d, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`chip ${
                        selectedDate.iso === d.iso ? 'on' : ''
                      }`}
                      onClick={() => setSelectedDate(d)}
                    >
                      <span className="c-day">{d.day}</span>
                      {d.date} {d.month}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label id="lblTime">Time</label>
                <div
                  className="chips"
                  role="group"
                  aria-labelledby="lblTime"
                  id="bkTimes"
                >
                  {times.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`chip ${selectedTime === t ? 'on' : ''}`}
                      onClick={() => setSelectedTime(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field two">
                <div>
                  <label htmlFor="bkName">Name</label>
                  <input
                    className="inp"
                    id="bkName"
                    placeholder="Full name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="bkTel">Mobile</label>
                  <input
                    className="inp"
                    id="bkTel"
                    placeholder="07…"
                    inputMode="tel"
                    autoComplete="tel"
                    value={tel}
                    onChange={(e) => setTel(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="bkNote">Anything we should know</label>
                <input
                  className="inp"
                  id="bkNote"
                  placeholder="Hair length, previous colour, allergies…"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              {showErr && (
                <p className="err on" id="bkErr">
                  Add your name and mobile number so we can confirm.
                </p>
              )}

              <p className="demo-note">
                Demonstration only. In production this posts to Cal.com, Calendly
                or a custom backend, writes to Google Calendar, and takes the
                deposit through Stripe.
              </p>
            </div>

            <div className="book-foot" id="bookFoot">
              <div className="book-sum">
                <span id="sumA">{svc} · Arb</span>
                <b id="sumB">
                  {selectedDate.day} {selectedDate.date} {selectedDate.month} at{' '}
                  {selectedTime}
                </b>
              </div>
              <button
                className="btn btn-solid"
                id="bkSubmit"
                onClick={handleSubmit}
              >
                <span>Request appointment</span>
              </button>
            </div>
          </>
        ) : (
          <div className="book-done on" id="bookDone">
            <div className="tick">
              <svg
                width="22"
                height="16"
                viewBox="0 0 22 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                <path d="M1 8l7 6L21 1" />
              </svg>
            </div>
            <h3>Request sent</h3>
            <p style={{ color: 'var(--bone-dim)', margin: 0 }} id="doneLine">
              We&apos;ll text you to confirm your booking for {svc} on{' '}
              {selectedDate.day} at {selectedTime}.
            </p>
            <p className="demo-note">
              Nothing was actually sent — this is a preview build.
            </p>
            <button
              className="btn btn-ghost"
              id="bookAgain"
              style={{ marginTop: '24px' }}
              onClick={handleResetAndClose}
            >
              <span>Close</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
