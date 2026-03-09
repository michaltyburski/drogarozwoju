import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

type BlogBreadcrumbsProps = {
  currentLabel: string;
};

export function BlogBreadcrumbs({ currentLabel }: BlogBreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
    >
      <Link href="/" className="transition-colors hover:text-foreground">
        Strona glowna
      </Link>
      <ChevronRight className="h-4 w-4" aria-hidden="true" />
      <Link href="/blog" className="transition-colors hover:text-foreground">
        Blog
      </Link>
      <ChevronRight className="h-4 w-4" aria-hidden="true" />
      <span className="truncate text-foreground">{currentLabel}</span>
    </nav>
  );
}
