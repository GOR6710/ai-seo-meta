import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI SEO Meta Description Generator | Free Meta Tag Generator',
  description: 'Generate optimized SEO meta descriptions using AI. Improve your search rankings and click-through rates with our free meta description generator.',
  keywords: ['meta description generator', 'SEO meta tags', 'AI SEO tool', 'meta description', 'search engine optimization'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialised">{children}</body>
    </html>
  );
}
