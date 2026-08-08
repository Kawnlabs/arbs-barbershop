import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Arb's Barbershop — Barbershop, Cheltenham",
  description:
    "Arb's Barbershop. Skin fades, beard trims, hot-towel wet shaves and kids' cuts in Cheltenham. Walk-ins welcome. Rated 5.0 from 134 Google reviews.",
  openGraph: {
    title: "Arb's Barbershop — Barbershop, Cheltenham",
    description:
      "Arb's Barbershop. Skin fades, beard trims, hot-towel wet shaves and kids' cuts in Cheltenham. Walk-ins welcome.",
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0908',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
