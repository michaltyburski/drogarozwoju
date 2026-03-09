import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Badge } from '@/components/ui/badge';
import { getPublishedBlogPostListItems } from '@/lib/blog';
import { siteConfig } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Artykuły o rozwoju osobistym, sprawczości i świadomym projektowaniu życia.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: `${siteConfig.name} - blog`,
    description:
      'Artykuły o rozwoju osobistym, sprawczości i świadomym projektowaniu życia.',
    url: '/blog',
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} - blog`,
    description:
      'Artykuły o rozwoju osobistym, sprawczości i świadomym projektowaniu życia.',
  },
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
}

export default function BlogPage() {
  const posts = getPublishedBlogPostListItems();

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="py-16 sm:py-24">
          <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Blog
              </span>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Artykuły wspierające świadomy rozwój
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Treści o klarowności, decyzjach, relacjach z samym sobą i zmianie,
                która nie opiera się wyłącznie na motywacji.
              </p>
            </div>

            {posts.length === 0 ? (
              <div className="mt-16 rounded-2xl border bg-card p-8">
                <h2 className="text-2xl font-semibold text-foreground">
                  Pierwsze artykuły pojawią się wkrótce.
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Struktura bloga jest już gotowa. Wystarczy dodać pierwszy wpis
                  Markdown do repozytorium, aby pojawił się tutaj automatycznie.
                </p>
              </div>
            ) : (
              <div className="mt-16 space-y-6">
                {posts.map((post) => (
                  <article
                    key={post.slug}
                    className="rounded-2xl border bg-card p-8 transition-colors hover:border-primary/40"
                  >
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span aria-hidden="true">•</span>
                      <span>{post.readingTimeMinutes} min czytania</span>
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold text-foreground">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-muted-foreground">
                      {post.description}
                    </p>
                    {post.tags.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-6 inline-flex font-medium text-primary underline underline-offset-4"
                    >
                      Czytaj artykuł
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
