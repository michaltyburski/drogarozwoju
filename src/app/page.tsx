import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/landing/hero';
import { Value } from '@/components/landing/value';
import { Faq } from '@/components/landing/faq';
import { Cta } from '@/components/landing/cta';
import { HowIWork } from '@/components/landing/how-i-work';
import { Pricing } from '@/components/landing/pricing';
import { siteConfig } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Coaching indywidualny',
  description:
    'Coaching online wspierający klarowność, sprawczość i trwałą zmianę. Umów bezpłatną konsultację i sprawdź, jak mogę Ci pomóc.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${siteConfig.name} - coaching indywidualny`,
    description:
      'Coaching online wspierający klarowność, sprawczość i trwałą zmianę. Umów bezpłatną konsultację.',
    url: '/',
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} - coaching indywidualny`,
    description:
      'Coaching online wspierający klarowność, sprawczość i trwałą zmianę. Umów bezpłatną konsultację.',
  },
};

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Value />
        {/* Testimonials hidden until real client feedback is ready. */}
        {/* <Testimonials /> */}
        <HowIWork />
        <Faq />
        <Pricing />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
