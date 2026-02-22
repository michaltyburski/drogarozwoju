import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const steps = [
  {
    step: 1,
    title: 'Zaczynamy od rozmowy',
    description:
      'Opowiadasz z czym przychodzisz i co jest dla Ciebie teraz ważne.\n ' +
      'Nie musisz mieć gotowego celu ani wiedzieć, „co dokładnie chcesz zmienić”.',
  },
  {
    step: 2,
    title: 'Porządkujemy sytuację',
    description:
      'Przyglądamy się temu, co jest dla Ciebie istotne, a co rozprasza uwagę lub energię. Oddzielamy fakty, przekonania i emocje, by zobaczyć pełniejszy obraz.',
  },
  {
    step: 3,
    title: 'Wybieramy jeden kierunek',
    description:
      'Skupiamy się na obszarze, który w tym momencie ma dla Ciebie największe znaczenie. Przekładamy wnioski na decyzje i możliwe działania.',
  },
  {
    step: 4,
    title: 'Wychodzisz z jasnością',
    description:
      'Z większym zrozumieniem swojej sytuacji, możliwych kierunków i kolejnych kroków. To Ty decydujesz, co dalej i w jakim tempie.',
  },
];

export function HowIWork() {
  return (
    <section id="jak-pracuje" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Jak pracuję?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Proces dopasowany do Ciebie, krok po kroku.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <Card key={step.step} className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                  <span className="text-2xl font-bold text-secondary-foreground">{step.step}</span>
                </div>
                <CardTitle>{step.title}</CardTitle>
                <CardDescription className="pt-2">
                  {step.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
