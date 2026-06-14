import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Anchor, TrendingUp, UserCheck } from 'lucide-react';

const valueProps = [
  {
    icon: <UserCheck className="h-8 w-8 text-chart-1" />,
    title: 'Klarowność',
    description: 'Porządek w myśleniu i priorytetach.',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-chart-1" />,
    title: 'Sprawczość',
    description: 'Decyzje, za którymi możesz stanąć.',
  },
  {
    icon: <Anchor className="h-8 w-8 text-chart-1" />,
    title: 'Trwałość',
    description: 'Zmiany, które zostają na dłużej.',
  },
];

export function Value() {
  return (
    <section id="wartosci" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Przestrzeń na Twoje decyzje i kierunek
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Współpraca jest czasem na zatrzymanie się, nazwanie tego, co dla Ciebie ważne, i sprawdzenie, jakie kroki są zgodne z Tobą.
          </p>
        </div>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
          {valueProps.map((prop) => (
            <Card key={prop.title} className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                  {prop.icon}
                </div>
                <CardTitle>{prop.title}</CardTitle>
                <CardDescription className="pt-2">
                  {prop.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
