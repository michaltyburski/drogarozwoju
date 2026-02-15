import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BarChart3, HeartHandshake, UserCheck } from 'lucide-react';

const valueProps = [
  {
    icon: <UserCheck className="h-8 w-8 text-chart-1" />,
    title: 'Spersonalizowane Strategie',
    description:
      'Otrzymasz indywidualne podejście i narzędzia dopasowane do Twoich unikalnych celów i wyzwań.',
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-chart-1" />,
    title: 'Zwiększona Pewność Siebie',
    description:
      'Wzmocnisz swoje poczucie własnej wartości i odważniej będziesz podejmować decyzje w życiu i pracy.',
  },
  {
    icon: <HeartHandshake className="h-8 w-8 text-chart-1" />,
    title: 'Równowaga Życie-Praca',
    description:
      'Nauczysz się zarządzać energią i czasem, aby znaleźć harmonię między życiem zawodowym a prywatnym.',
  },
];

export function Value() {
  return (
    <section id="wartosci" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Co zyskasz dzięki współpracy?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Inwestycja w siebie to najlepsza decyzja, jaką możesz podjąć. Zobacz,
            jak mogę Ci pomóc.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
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