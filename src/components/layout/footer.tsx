'use client';

import * as React from 'react';

export function Footer() {
  const [year, setYear] = React.useState<number | null>(null);

  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t">
      <div className="container flex h-14 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          &copy; {year} Droga Rozwoju. Wszelkie prawa
          zastrzeżone.
        </p>
      </div>
    </footer>
  );
}