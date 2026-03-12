import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'hero-background'
  );

  return (
    <section className="relative h-[calc(100dvh-8rem)] min-h-[32rem] w-full sm:h-[calc(100dvh-9rem)] lg:h-[calc(100dvh-10rem)]">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <div className="container max-w-4xl animate-fade-in-up space-y-6">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl lg:text-7xl">
            A gdyby dało się realizować plany z poczuciem lekkości i spokoju?
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-8 text-primary-foreground/90 md:text-2xl md:leading-9">
            Coaching ICF dla tych, którzy chcą odnaleźć balans między
            działaniem
            <br />
            a wewnętrznym spokojem. Poukładaj priorytety i zacznij tworzyć
            codzienność, w której czujesz, że jesteś na właściwej drodze.
          </p>
          <Button size="lg" className="px-8 py-6 text-base" asChild>
            <Link href="#cta">Umów bezpłatną konsultację</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
