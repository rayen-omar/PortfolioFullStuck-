import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Portfolio Développeur Full Stack',
    template: '%s | Portfolio Développeur Full Stack',
  },
  description: 'Portfolio professionnel d\'un développeur full stack spécialisé en React, Next.js, TypeScript et Node.js',
  keywords: ['portfolio', 'développeur', 'full stack', 'React', 'Next.js', 'TypeScript'],
  authors: [{ name: 'Votre Nom' }],
  creator: 'Votre Nom',
  publisher: 'Votre Nom',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://votre-portfolio.com'), // Remplacez par votre URL
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://votre-portfolio.com', // Remplacez par votre URL
    siteName: 'Portfolio Développeur Full Stack',
    title: 'Portfolio Développeur Full Stack',
    description: 'Portfolio professionnel d\'un développeur full stack spécialisé en React, Next.js, TypeScript et Node.js',
    images: [
      {
        url: '/images/og-image.jpg', // Créez cette image
        width: 1200,
        height: 630,
        alt: 'Portfolio Développeur Full Stack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio Développeur Full Stack',
    description: 'Portfolio professionnel d\'un développeur full stack spécialisé en React, Next.js, TypeScript et Node.js',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <head>
        {/* Preconnect pour optimiser les performances */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Meta tags pour les performances */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0ea5e9" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        
        {/* Manifest */}
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
