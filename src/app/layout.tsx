import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/react';

export const metadata: Metadata = {
  title: 'Akankshya | Michigan Realtor & Senior Underwriter',
  description: 'Trusted, fun, and results-driven real estate services in Michigan, USA. Senior Underwriter mortgage expertise, luxury property listings, home valuation, and personalized home matching. #goldenkeygroup',
  keywords: ['Michigan Realtor', 'Akankshya Realtor', 'Bloomfield Hills Real Estate', 'Birmingham MI Homes', 'Senior Underwriter Realtor', 'Troy MI Real Estate', 'Ann Arbor Homes', 'Golden Key Group'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col selection:bg-brand-600 selection:text-white">
        <Navbar />
        <main className="flex-grow pt-24">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
