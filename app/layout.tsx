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

const SITE_TITLE = 'NOIRÉ | A Premium Specialty Coffee Experience';
const SITE_DESCRIPTION =
  'Discover NOIRÉ — thoughtfully crafted coffee, unforgettable flavours, and moments worth remembering.';

function resolveConfiguredSiteUrl(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;

  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
      ? parsed
      : undefined;
  } catch {
    return undefined;
  }
}

const siteUrl = resolveConfiguredSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl, alternates: { canonical: '/' } } : {}),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: 'NOIRÉ',
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
    siteName: 'NOIRÉ',
    locale: 'en_IN',
    ...(siteUrl
      ? {
          url: '/',
          images: [
            {
              url: '/images/hero/hero-espresso.jpg',
              width: 1152,
              height: 864,
              alt: 'NOIRÉ dark stoneware cup of espresso with warm crema',
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    ...(siteUrl ? { images: ['/images/hero/hero-espresso.jpg'] } : {}),
  },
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
