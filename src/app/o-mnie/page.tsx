import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function AboutMePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container py-16 sm:py-24 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
              O mnie
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Strona w budowie. Więcej informacji wkrótce.
            </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
