import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Dla kogo jest przeznaczony coaching?',
    answer:
      'Coaching jest dla każdej osoby, która chce świadomie pracować nad swoim rozwojem, osiągać cele zawodowe lub osobiste, poprawić jakość życia i zwiększyć swoją efektywność. Niezależnie od tego, czy jesteś menedżerem, przedsiębiorcą, czy specjalistą - coaching może Ci pomóc.',
  },
  {
    question: 'Jak wygląda pierwsza sesja?',
    answer:
      'Pierwsza sesja to tzw. sesja kontraktowa. Jest bezpłatna i trwa około 30-45 minut. Służy wzajemnemu poznaniu się, omówieniu Twoich oczekiwań i celów, a także zasad naszej współpracy. To czas, abyś mógł/mogła zdecydować, czy jestem odpowiednią osobą, aby Ci towarzyszyć w Twojej drodze.',
  },
  {
    question: 'Ile trwa proces coachingowy?',
    answer:
      'To zależy od Twojego celu, tematu i tempa pracy. Na początek sugeruję 3 pełne sesje w odstępach 1-2 tygodni. To nie musi być deklaracja na długi proces - często już po 3 spotkaniach pojawia się większa jasność, konkretne wnioski i pierwsze efekty. Po tym czasie wspólnie weryfikujemy kierunek i decydujesz, czy chcesz zakończyć pracę, czy kontynuować ją dalej i pogłębiać kolejne obszary.',
  },
  {
    question: 'Czy sesje odbywają się online?',
    answer:
      'Tak, wszystkie sesje odbywają się w 100% online za pośrednictwem bezpiecznej platformy wideo. Dzięki temu możemy współpracować niezależnie od tego, gdzie się znajdujesz, oszczędzając Twój czas na dojazdy.',
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-secondary py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Często zadawane pytania
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Masz pytania? Tutaj znajdziesz odpowiedzi na te najczęstsze.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full max-w-2xl mx-auto">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
