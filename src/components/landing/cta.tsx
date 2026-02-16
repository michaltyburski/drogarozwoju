'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getMotivationalSnippet } from '@/app/actions';
import { Quote } from 'lucide-react';

export function Cta() {
  const [snippet, setSnippet] = React.useState<string>(
    'Ładuję inspirację dla Ciebie...'
  );

  React.useEffect(() => {
    getMotivationalSnippet().then(setSnippet);
  }, []);

  return (
    <section id="cta" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <Quote className="absolute -left-4 -top-2 h-8 w-8 text-primary/50" />
              <p className="text-lg italic text-muted-foreground">{snippet}</p>
            </div>
          </div>

          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Jesteś gotów na zmianę? Zrób pierwszy krok.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Skorzystaj z bezpłatnej konsultacji i sprawdź, jak mogę Ci pomóc
            osiągnąć Twoje cele.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="https://cal.com/placeholder" target="_blank">
                Umów bezpłatną konsultację
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
