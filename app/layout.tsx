import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { AnimationProvider } from '@/components/animations/AnimationProvider';
import { SmoothScroll } from '@/components/animations/SmoothScroll';
import { Preloader } from '@/components/layout/Preloader';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NOIRÉ — Specialty Coffee House & Roastery',
  description:
    'An extraordinary coffee experience, crafted for moments worth remembering. Rare single-origin harvests, cast-iron roasting, and unhurried hospitality.',
};

export const viewport: Viewport = {
  themeColor: '#17100D',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#17100D] text-[#F8F5EF] selection:bg-[#C9A477] selection:text-[#17100D]">
        <AnimationProvider>
          <SmoothScroll>
            <Preloader />
            <CustomCursor />
            <Navbar />
            <div id="page-shell" className="relative flex min-h-screen flex-col">
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </SmoothScroll>
        </AnimationProvider>
      </body>
    </html>
  );
}
