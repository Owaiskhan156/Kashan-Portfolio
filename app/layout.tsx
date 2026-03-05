import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Muhammad Kashan | Professional YouTube Thumbnail Designer',
    template: '%s | Muhammad Kashan',
  },
  description: 'Professional YouTube thumbnail designer helping content creators stand out with eye-catching designs that boost click-through rates.',
  keywords: ['YouTube Thumbnail Designer', 'Graphic Designer', 'Thumbnail Design', 'YouTube Graphics', 'Content Creator'],
  authors: [{ name: 'Muhammad Kashan' }],
  creator: 'Muhammad Kashan',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yourdomain.com',
    siteName: 'Muhammad Kashan Portfolio',
    title: 'Muhammad Kashan | Professional YouTube Thumbnail Designer',
    description: 'Professional YouTube thumbnail designer helping content creators stand out.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Muhammad Kashan - YouTube Thumbnail Designer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Kashan | Professional YouTube Thumbnail Designer',
    description: 'Professional YouTube thumbnail designer helping content creators stand out.',
    images: ['/images/twitter-image.jpg'],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
