import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const pricingTiers = [
  {
    name: 'Konsultacja Wstępna',
    price: 'Bezpłatna',
    description: 'Poznajmy się i sprawdźmy, jak mogę Ci pomóc.',
    features: [
      '30-45 minut rozmowy online',
      'Omówienie Twoich celów',
      'Bez zobowiązań',
    ],
    cta: 'Umów konsultację',
    featured: false,
  },
  {
    name: 'Sesja Pojedyncza',
    price: '300 PLN',
    description: 'Gdy potrzebujesz doraźnego wsparcia lub nowej perspektywy.',
    features: [
      '60-75 minut sesji online',
      'Skupienie na konkretnym wyzwaniu',
      'Elastyczność terminów',
    ],
    cta: 'Umów sesję',
    featured: false,
  },
  {
    name: 'Pakiet 4 Sesji',
    price: '1100 PLN',
    description: 'Rekomendowany do głębszej i regularnej pracy nad celem.',
    features: [
      '4 sesje po 60-75 minut',
      'Regularne spotkania co 1-2 tygodnie',
      'Ciągłość i pogłębiony proces',
    ],
    cta: 'Rozpocznij proces',
    featured: true,
  },
];

export function Pricing() {
  return (
    <section id="oferta" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Oferta i Cennik
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Wybierz formę współpracy, która najlepiej odpowiada Twoim
            potrzebom.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 mx-auto max-w-sm md:max-w-4xl lg:max-w-5xl">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.name}
              className={`flex flex-col ${
                tier.featured ? 'border-primary shadow-lg' : ''
              }`}
            >
              <CardHeader>
                <CardTitle>{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-4xl font-bold mb-4">{tier.price}</p>
                <ul className="space-y-2">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={tier.featured ? 'default' : 'outline'}
                  asChild
                >
                  <Link href="#cta">{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
