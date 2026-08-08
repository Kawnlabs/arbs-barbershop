'use client';

interface MobileBarProps {
  onOpenBooking: () => void;
}

export default function MobileBar({ onOpenBooking }: MobileBarProps) {
  return (
    <div className="mbar">
      <a href="tel:+447456788274">Call</a>
      <a
        href="https://maps.google.com/?q=10+Henrietta+St+Cheltenham+GL50+4AA"
        target="_blank"
        rel="noopener noreferrer"
      >
        Directions
      </a>
      <button className="primary js-book" onClick={onOpenBooking}>
        Book
      </button>
    </div>
  );
}
