import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    name: 'Anna K.',
    title: 'Manager Marketingu',
    quote:
      'Dzięki sesjom zyskałam nową perspektywę na swoją karierę. Nauczyłam się stawiać granice i skuteczniej zarządzać zespołem. To była przełomowa zmiana.',
    avatarId: 'testimonial-1',
  },
  {
    name: 'Tomasz L.',
    title: 'Przedsiębiorca',
    quote:
      'Coaching pomógł mi uporządkować priorytety i znaleźć równowagę między prowadzeniem firmy a życiem prywatnym. Polecam każdemu, kto czuje, że utknął w miejscu.',
    avatarId: 'testimonial-2',
  },
  {
    name: 'Ewa S.',
    title: 'Specjalistka IT',
    quote:
      'Zawsze bałam się wystąpień publicznych. Po kilku spotkaniach moja pewność siebie wzrosła nie do poznania. Teraz prezentacje to dla mnie czysta przyjemność.',
    avatarId: 'testimonial-3',
  },
  {
    name: 'Katarzyna P.',
    title: 'Project Manager',
    quote:
      'Praca z Michałem pomogła mi odkryć moje mocne strony i odzyskać pewność siebie. Nauczyłam się lepiej zarządzać stresem i asertywnie komunikować swoje potrzeby w zespole.',
    avatarId: 'testimonial-4',
  },
  {
    name: 'Paweł Z.',
    title: 'Programista',
    quote:
      'Sesje pozwoliły mi spojrzeć na moją ścieżkę kariery z zupełnie innej strony. Zrozumiałem, co jest dla mnie naprawdę ważne i podjąłem kluczowe decyzje dotyczące dalszego rozwoju.',
    avatarId: 'testimonial-5',
  },
];

export function Testimonials() {
  return (
    <section id="opinie" className="bg-secondary py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Co mówią moi klienci?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Twoja transformacja jest moim największym sukcesem.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const image = PlaceHolderImages.find(
                (img) => img.id === testimonial.avatarId
              );
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="h-full">
                      <CardContent className="flex h-full flex-col justify-between p-6">
                        <blockquote className="italic text-muted-foreground">
                          &ldquo;{testimonial.quote}&rdquo;
                        </blockquote>
                        <div className="mt-6 flex items-center gap-4">
                          <Avatar>
                            {image && (
                              <AvatarImage
                                src={image.imageUrl}
                                alt={`Avatar of ${testimonial.name}`}
                                data-ai-hint={image.imageHint}
                              />
                            )}
                            <AvatarFallback>
                              {testimonial.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {testimonial.title}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
