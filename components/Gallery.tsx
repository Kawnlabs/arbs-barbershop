'use client';

import Image from 'next/image';

interface GalleryProps {
  onOpenLightbox: (src: string, alt: string) => void;
}

export default function Gallery({ onOpenLightbox }: GalleryProps) {
  const items = [
    {
      src: '/images/team-1.jpg',
      alt: 'Skin fade blended at the temple',
      className: 'g1',
      width: 800,
      height: 1000,
      cap: 'Mid fade · Foil finish',
    },
    {
      src: '/images/team-2.jpg',
      alt: 'Inside the shop on Henrietta Street',
      className: 'g2',
      width: 1200,
      height: 750,
      cap: 'The chair · Henrietta St',
    },
    {
      src: '/images/team-3.jpg',
      alt: 'Beard shaped and lined up',
      className: 'g3',
      width: 800,
      height: 800,
      cap: 'Beard work & razor line',
    },
    {
      src: '/images/team-4.jpg',
      alt: 'Hot towel and straight razor finish',
      className: 'g4',
      width: 800,
      height: 1066,
      cap: 'Hot towel wrap',
    },
    {
      src: '/images/team-5.jpg',
      alt: 'Edges squared off',
      className: 'g5',
      width: 800,
      height: 1066,
      cap: 'Sharp neck lineup',
    },
  ];

  return (
    <section className="section wrap" id="gallery" aria-labelledby="gal-h">
      <div style={{ marginBottom: '52px' }}>
        <p className="eyebrow" data-fade>
          Gallery
        </p>
        <h2 className="display d-2" id="gal-h" style={{ marginTop: '22px' }}>
          <span className="mask">
            <span>Behind the</span>
          </span>
          <span className="mask">
            <span>
              <em className="italic">glass</em>.
            </span>
          </span>
        </h2>
      </div>

      <div className="gal" id="gal">
        {items.map((item, idx) => (
          <figure key={idx} className={item.className} data-fade>
            <div className="frame">
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
              />
              <span className="f-cap">{item.cap}</span>
              <button
                type="button"
                aria-label={`View ${item.alt} full size`}
                data-cursor="view"
                onClick={() => onOpenLightbox(item.src, item.alt)}
              ></button>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
