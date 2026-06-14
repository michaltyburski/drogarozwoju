'use client';

import * as React from 'react';
import Link from 'next/link';
import { Leaf, Menu } from 'lucide-react';

import { Button, buttonVariants } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/#wartosci', label: 'Wartości' },
  // Restore when the testimonials section is visible again.
  // { href: '/#opinie', label: 'Opinie' },
  { href: '/#jak-pracuje', label: 'Jak pracuję' },
  { href: '/#oferta', label: 'Oferta' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/blog', label: 'Blog' },
  { href: '/o-mnie', label: 'O mnie' },
];

function NavMenu({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <nav
      className={cn(
        'flex items-center gap-4',
        isMobile ? 'flex-col items-stretch gap-6 text-lg' : 'hidden md:flex'
      )}
    >
      {navLinks.map(({ href, label }) => {
        const link = (
          <Link
            href={href}
            className={cn(
              buttonVariants({ variant: 'ghost' }),
              isMobile && 'w-full text-left'
            )}
          >
            {label}
          </Link>
        );

        return isMobile ? (
          <SheetClose asChild key={href}>
            {link}
          </SheetClose>
        ) : (
          <Button key={href} variant="ghost" asChild>
            {link}
          </Button>
        );
      })}
    </nav>
  );
}

export function Header() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-bold">Droga Rozwoju</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <NavMenu />
          {mounted ? (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="p-4 pt-12">
                  <NavMenu isMobile />
                </div>
              </SheetContent>
            </Sheet>
          ) : (
            <div className="h-10 w-10 md:hidden" />
          )}
        </div>
      </div>
    </header>
  );
}
