import type { Metadata } from 'next';
import { Providers } from '@/components/providers';
import './globals.css';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'StartFast - Free Next.js SaaS Boilerplate',
  description: 'Launch your SaaS product faster with our free, open-source Next.js boilerplate',
  openGraph: {
    title: 'StartFast - Free Next.js SaaS Boilerplate',
    description: 'Launch your SaaS product faster with our free, open-source Next.js boilerplate',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StartFast - Free Next.js SaaS Boilerplate',
    description: 'Launch your SaaS product faster with our free, open-source Next.js boilerplate',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body className="font-sans">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
