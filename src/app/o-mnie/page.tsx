import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutMePage() {
  const aboutImage = PlaceHolderImages.find(
    (img) => img.id === 'about-me-portrait'
  );

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="py-16 sm:py-24">
          <div className="container">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-3">
              <div className="md:col-span-1">
                {aboutImage && (
                  <div className="relative aspect-[3/4] w-full max-w-sm mx-auto">
                    <Image
                      src={aboutImage.imageUrl}
                      alt="Michał Tyburski, coach"
                      fill
                      className="rounded-lg object-cover shadow-lg"
                      data-ai-hint={aboutImage.imageHint}
                    />
                  </div>
                )}
              </div>
              <div className="space-y-6 md:col-span-2">
                <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
                  Cześć, jestem Michał.
                </h1>
                <div className="space-y-4 text-lg text-muted-foreground">
                  <p>
                    Przez kilkanaście lat pracowałem w dynamicznym świecie biznesu,
                    zarządzając zespołami i projektami w międzynarodowych
                    korporacjach. Widziałem z bliska, jak wielką presję i
                    wyzwania niesie ze sobą dążenie do sukcesu. Zauważyłem też,
                    jak często w tym pędzie gubimy kontakt z samym sobą,
                    swoimi wartościami i prawdziwymi potrzebami.
                  </p>
                  <p>
                    Te doświadczenia stały się fundamentem mojej drogi jako
                    coacha. Zrozumiałem, że prawdziwy rozwój nie polega na
                    nieustannym parciu do przodu za wszelką cenę, ale na
                    świadomym, zrównoważonym wzroście, który daje poczucie
                    sensu i spełnienia.
                  </p>
                  <p>
                    Dziś, jako certyfikowany coach, towarzyszę liderom,
                    menedżerom i specjalistom w ich własnej podróży. Pomagam im
                    odnaleźć klarowność w chaosie, odzyskać sprawczość i
                    wprowadzać trwałe zmiany, które są zgodne z ich
                    wewnętrznym kompasem.
                  </p>
                  <p>
                    Wierzę, że każdy z nas ma w sobie potencjał do życia i
                    pracy w zgodzie ze sobą. Moją misją jest pomagać Ci go
                    odkryć i w pełni wykorzystać.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
