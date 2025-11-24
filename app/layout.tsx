import type { Metadata } from 'next';
import { Manrope, Agdasima } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const agdasima = Agdasima({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-agdasima',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Eryk Son Landing Page Reveal | Nordic Studio',
  description:
    'A visual storyteller focused on shaping timeless fashion narratives',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${agdasima.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
