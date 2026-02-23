// app/layout.tsx
import { Playfair_Display, Merriweather, Pacifico } from 'next/font/google';
import './globals.css';

// Main body font
const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-body', // we’ll use this CSS variable
  display: 'swap',
});

// Heading font
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'], // must specify weights available for Playfair Display
  variable: '--font-heading',
  display: 'swap',
});

// Accent font (Pacifico only supports 400)
const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400', // required even if only one weight
  variable: '--font-accent',
  display: 'swap',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${merriweather.variable} ${playfair.variable} ${pacifico.variable}`}>
      <body>{children}</body>
    </html>
  );
}
