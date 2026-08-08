'use client';

import { useEffect } from 'react';

interface LightboxModalProps {
  isOpen: boolean;
  src: string;
  alt: string;
  onClose: () => void;
}

export default function LightboxModal({
  isOpen,
  src,
  alt,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="lightbox"
      className={`lightbox ${isOpen ? 'on' : ''}`}
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        id="lbClose"
        className="lb-close"
        aria-label="Close lightbox"
        onClick={onClose}
      >
        &times;
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img id="lbImg" src={src} alt={alt} className="ready" />
    </div>
  );
}
