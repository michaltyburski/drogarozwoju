'use client';

import * as React from 'react';
import { getMotivationalSnippet } from '@/app/actions';
import { Quote } from 'lucide-react';
import Cal from '@calcom/embed-react';

export function Cta() {
  const [snippet, setSnippet] = React.useState<string>(
    'Ładuję inspirację dla Ciebie...'
  );

  React.useEffect(() => {
    getMotivationalSnippet().then(setSnippet);
  }, []);

  return (
    <section id="cta" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <Quote className="absolute -left-4 -top-2 h-8 w-8 text-primary/50" />
              <p className="text-lg italic text-muted-foreground">{snippet}</p>
            </div>
          </div>

          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Umów bezpłatną konsultację
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Wybierz dogodny termin i zarezerwuj 30-minutową rozmowę, podczas
            której omówimy Twoje cele i sprawdzimy, jak mogę Cię wesprzeć.
          </p>
        </div>
        <div className="mt-12 overflow-hidden rounded-lg border">
          <Cal
            calLink="michał-tyburski/rozmowa"
            config={{
              layout: 'month_view',
              theme: 'light',
              colors: {
                brandingColor: '#418269',
              },
            }}
          />
        </div>
      </div>
    </section>
  );
}
