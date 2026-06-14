import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Cta } from '@/components/landing/cta';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { siteConfig } from '@/lib/seo';
import { AboutCredentials } from './about-credentials';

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
          <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              <div className="text-lg leading-8 text-muted-foreground">
                {aboutImage && (
                  <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg sm:float-left sm:mb-4 sm:mr-8 sm:mt-1 sm:w-[min(42%,22rem)]">
                    <Image
                      src={aboutImage.imageUrl}
                      alt="Michał Tyburski, coach"
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 350px, (min-width: 640px) 42vw, 100vw"
                      data-ai-hint={aboutImage.imageHint}
                    />
                  </div>
                )}
                <p className="text-xl font-semibold text-foreground">
                  Mam na imię Michał.
                </p>
                <p className="mt-4">
                  Miałem w życiu taki moment, w którym w pewnym sensie doszedłem do ściany.
                </p>
                <p className="mt-4">
                  Przez jakiś czas próbowałem ją po prostu przepchnąć. Później zacząłem w nią uderzać coraz mocniej. Oczywiście do przodu, bo tylko tak wtedy umiałem.
                </p>
                <p className="mt-4">
                  Chwilę zajęło mi odkrycie, że nie każdą przeszkodę da się pokonać siłą. Czasami trzeba się zatrzymać, rozejrzeć dookoła i zadać sobie pytanie, czy problemem jest sama ściana, czy sposób, w jaki próbujemy przez nią przejść.
                </p>
                <p className="mt-4">
                  Od tamtej pory fascynuje mnie pytanie:
                </p>
                <p className="mt-4 text-xl font-semibold text-foreground">
                  Jak żyć w sposób świadomy, spokojny i zgodny ze sobą?
                </p>
                <p className="mt-4">
                  Nie ma na to jednego, gotowego przepisu, mimo że nie brakuje ludzi, którzy twierdzą, że taki posiadają.
                </p>
                <p className="mt-4">
                  Moim zdaniem ta plansza ma zbyt wiele ruchomych części, aby móc pewnego dnia powiedzieć: „Już wszystko wiem”.
                </p>
                <p className="mt-4">
                  Dlatego sam regularnie wracam do pytań o to, co teraz jest dla mnie naprawdę ważne, jak podejmować decyzje w zgodzie ze sobą i jak budować życie, które naprawdę ma sens.
                </p>
                <p className="mt-4">
                  Z czasem odkryłem, że odpowiedzi na te pytania rzadko pojawiają się wtedy, gdy próbujemy znaleźć je jak najszybciej. Częściej przychodzą wtedy, gdy zatrzymamy się na chwilę, zmienimy perspektywę i stworzymy przestrzeń do przyjrzenia się temu, co naprawdę myślimy, czujemy i czego potrzebujemy.
                </p>
                <p className="mt-4">
                  Problem polega na tym, że samemu jest to zaskakująco trudne.
                </p>
                <p className="mt-4">
                  Każdy z nas patrzy na świat przez własne doświadczenia, przekonania i historie, które nosi w sobie od lat. Trudno zobaczyć całą planszę, kiedy stoi się na jednym z jej pól.
                </p>
                <p className="mt-4">
                  Właśnie dlatego tak bardzo cenię dobre rozmowy.
                </p>
                <p className="mt-4">
                  Takie, które nie polegają na dawaniu rad ani gotowych odpowiedzi. Takie, które pozwalają spojrzeć na własną sytuację z nowej perspektywy. Czasem szerzej, dostrzegając cały obraz. Czasem bardziej szczegółowo, przyglądając się jednej konkretnej rzeczy, której wcześniej nie zauważaliśmy.
                </p>
                <p className="mt-4">
                  To doświadczenie pokazało mi, jak wiele może zmienić rozmowa prowadzona z ciekawością, uważnością i bez potrzeby udowadniania czegokolwiek.
                </p>
                <p className="mt-4">
                  Nie jestem osobą, która powie Ci, co masz zrobić. Bardziej interesuje mnie wspólne poszukiwanie perspektywy, która pozwoli Ci lepiej zrozumieć własną sytuację i podjąć decyzje, które będą naprawdę Twoje.
                </p>
                <p className="mt-4">
                  Jeśli stoisz przed zmianą, ważną decyzją albo po prostu czujesz, że chcesz odzyskać większą jasność co do kierunku, w którym zmierzasz, chętnie będę Ci w tym towarzyszył.
                </p>
              </div>
              <Separator className="clear-both my-8" />
              <div className="space-y-4 rounded-lg bg-secondary p-6">
                <h3 className="font-semibold text-secondary-foreground">
                  Moje doświadczenie i kwalifikacje
                </h3>
                <p className="text-muted-foreground">
                  Jestem certyfikowanym coachem ICF. Ukończyłem szereg szkoleń i warsztatów pogłębiających moje umiejętności. Aktywnie współtworzę kręgi rozwojowe, organizuję męskie zjazdy i prowadzę newsletter.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Certyfikowany Coach ICF</Badge>
                  <Badge variant="secondary">Facylitator Kręgów</Badge>
                  <Badge variant="secondary">Rozwój Osobisty</Badge>
                </div>
                <AboutCredentials />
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
