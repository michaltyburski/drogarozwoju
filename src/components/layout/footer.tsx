'use client';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex h-14 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Droga Rozwoju. Wszelkie prawa
          zastrzeżone.
        </p>
      </div>
    </footer>
  );
}
