import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/landing/hero';
import { Value } from '@/components/landing/value';
import { Testimonials } from '@/components/landing/testimonials';
import { Faq } from '@/components/landing/faq';
import { Cta } from '@/components/landing/cta';
import { HowIWork } from '@/components/landing/how-i-work';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Value />
        <Testimonials />
        <HowIWork />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
