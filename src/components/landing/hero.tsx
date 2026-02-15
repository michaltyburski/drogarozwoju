import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'hero-background'
  );

  return (
    <section className="relative h-[calc(100dvh-3.5rem)] w-full">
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
            Odkryj swoją drogę do pełni potencjału.
          </h1>
          <p className="text-lg text-primary-foreground/80 md:text-xl">
            Indywidualny coaching dla profesjonalistów i osób pragnących
            świadomego rozwoju.
          </p>
          <Button size="lg" asChild>
            <Link href="#cta">Umów bezpłatną konsultację</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
