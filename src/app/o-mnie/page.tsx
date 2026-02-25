import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Cta } from '@/components/landing/cta';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { siteConfig } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'O mnie',
  description:
    'Poznaj moje doświadczenie i podejście do coachingu. Sprawdź, jak pracuję i czy ten styl współpracy będzie dla Ciebie odpowiedni.',
  alternates: {
    canonical: '/o-mnie',
  },
  openGraph: {
    title: `${siteConfig.name} - o mnie`,
    description:
      'Poznaj moje doświadczenie i podejście do coachingu. Sprawdź, jak pracuję i czy ten styl współpracy będzie dla Ciebie odpowiedni.',
    url: '/o-mnie',
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} - o mnie`,
    description:
      'Poznaj moje doświadczenie i podejście do coachingu. Sprawdź, jak pracuję i czy ten styl współpracy będzie dla Ciebie odpowiedni.',
  },
};

export default function AboutMePage() {
  const aboutImage = PlaceHolderImages.find(
    (img) => img.id === 'about-me-portrait'
  );

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-3">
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
                <div className="space-y-4 text-lg text-muted-foreground">
                  <p className="text-xl font-semibold text-foreground">
                    Mam na imię Michał i przez wiele lat żyłem tak, jak myślałem, że „trzeba”.
                  </p>
                  <p>
                    Realizowałem kolejne cele, miałem dobrą pracę, znajomych, plany zakładania rodziny ... ale w środku czułem, że coś jest nie tak.
                  </p>
                  <p>
                    Początkowo nie wiedziałem co to jest. Z zewnątrz wszystko wyglądało dobrze ale w środku był głos, który mówił, że ukrywam się za maskami i nie jestem w zgodzie ze sobą.
                  </p>
                  <p>
                    Na początku ten głos tylko szeptał. Łatwo go było zagłuszyć. Potem zaczął krzyczeć i trząść całym moim życiem, które ostatecznie zaczęło się walić.
                  </p>
                  <p>
                    Aż w końcu przyszedł moment, kiedy zrozumiałem, że zmiana nie wydarzy się sama. Zacząłem się zatrzymywać i częściej pytać siebie, czego naprawdę chcę. To nie była prosta droga — czasem było więcej znaków zapytania niż odpowiedzi. Próbowałem różnych metod, warsztatów, doświadczeń. Szukałem głównie na zewnętrz, ale ostatecznie najwięcej odnalazłem w sobie.
                    I właśnie wtedy zrozumiałem coś ważnego: trwała zmiana nie zaczyna się na zewnątrz. Zaczyna się w środku — od samoświadomości.
                  </p>
                  <p>
                    Dziś towarzyszę ludziom w procesie odkrywania tego, co jest ich własne. 
                    Pomagam w nazywaniu wartości i projektowaniu życia, które jest spójne i pełne sensu.
                  </p>
                  <p>
                    Nie daję gotowych odpowiedzi, bo wierzę, że każdy je w sobie ma.
                    Moim zadaniem jest stworzyć przestrzeń, w której możesz usłyszeć siebie wyraźniej.
                  </p>
                   <p>
                    Wiem, jak trudno zrobić pierwszy krok, kiedy coś w środku woła o zmianę. Wiem też, jak ogromną różnicę robi to, gdy obok jest ktoś — spokojny, uważny, wspierający.
                  </p>
                  <p>
                    Jeśli czujesz, że to dobry moment, żeby przyjrzeć się sobie i temu, dokąd chcesz iść, jestem tu, by Ci w tym towarzyszyć.
                  </p>
                </div>
                <Separator className="my-8" />
                <div className="space-y-4 rounded-lg bg-secondary p-6">
                    <h3 className="font-semibold text-secondary-foreground">Moje doświadczenie i kwalifikacje</h3>
                    <p className="text-muted-foreground">
                      Jestem certyfikowanym coachem ICF. Ukończyłem szereg szkoleń i warsztatów pogłębiających moje umiejętności. Aktywnie współtworzę kręgi rozwojowe, organizuję męskie zjazdy i prowadzę newsletter.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">Certyfikowany Coach ICF</Badge>
                        <Badge variant="secondary">Facylitator Kręgów</Badge>
                        <Badge variant="secondary">Rozwój Osobisty</Badge>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
