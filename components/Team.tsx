'use client';

import Image from 'next/image';

export default function Team() {
  return (
    <section className="section wrap" id="team" aria-labelledby="team-h">
      <div style={{ marginBottom: '52px' }}>
        <p className="eyebrow" data-fade>
          The barber
        </p>
        <h2 className="display d-2" id="team-h" style={{ marginTop: '22px' }}>
          <span className="mask">
            <span>One chair.</span>
          </span>
          <span className="mask">
            <span>
              Full <em className="italic">focus</em>.
            </span>
          </span>
        </h2>
      </div>

      <div className="team solo">
        <article className="member" data-fade>
          <div className="frame">
            <Image
              src="/images/team-arb.jpg"
              alt="Arb, Master Barber"
              width={800}
              height={1000}
            />
          </div>
          <div>
            <h3 className="display d-3" style={{ margin: '0 0 6px' }}>
              Arb
            </h3>
            <div className="role">Owner &amp; Master Barber</div>
            <p className="lede" style={{ marginTop: '18px' }}>
              Ten years behind the chair, five of them on Henrietta Street.
              Arb runs a single-chair shop so nobody gets handed off to a junior
              or rushed out for the next slot.
            </p>
            <p className="chair-note">
              Specialist in foil razor skin fades, beard shaping &amp; cut-throat
              wet shaves.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
