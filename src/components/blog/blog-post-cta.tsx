import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BlogPostCta() {
  return (
    <section className="mt-16 rounded-2xl border border-primary/20 bg-secondary p-8">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Chcesz przyjrzec sie swojej sytuacji spokojnie i bez presji?
        </h2>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          Bezplatna konsultacja to przestrzen, w ktorej mozemy nazwac Twoje
          wyzwanie, uporzadkowac kierunek i sprawdzic, czy taka forma wsparcia
          bedzie dla Ciebie pomocna.
        </p>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          Bez zobowiazan i bez gotowych recept. Po prostu konkretna rozmowa na
          start.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/#cta">
            Umow bezplatna konsultacje
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
