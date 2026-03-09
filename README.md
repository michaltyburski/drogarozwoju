# Droga Rozwoju

Strona internetowa usługi coachingowej budowana w Next.js (App Router), zaprojektowana jako landing page z przygotowaniem pod dalszą rozbudowę (blog, dodatkowe podstrony i produkty cyfrowe).

## Produkcja

- Główna domena: `https://drogarozwoju.eu`

## Zakres projektu

- Landing page z sekcjami: Hero, Wartości, Opinie, Jak pracuję, Oferta, FAQ, CTA.
- Podstrona: `o-mnie`.
- Integracja CTA z kalendarzem `cal.com`.
- Fundament SEO technicznego:
  - metadata globalne i per strona (`title`, `description`, `canonical`, Open Graph, Twitter),
  - `robots.txt`,
  - `sitemap.xml`,
  - structured data JSON-LD (`Organization`, `ProfessionalService`, `WebSite`).

## Stack technologiczny

- `Next.js 15` (App Router)
- `React 19` + `TypeScript`
- `Tailwind CSS`
- `shadcn/ui` + `Radix UI`
- `ESLint` (flat config) + `TypeScript` checks

## Uruchomienie lokalne

1. Zainstaluj zależności:

```bash
npm install
```

2. Uruchom środowisko developerskie:

```bash
npm run dev
```

3. Otwórz:

`http://localhost:3000`

## Skrypty

- `npm run dev` - start development server
- `npm run lint` - lint (`eslint . --max-warnings=0`)
- `npm run typecheck` - walidacja TypeScript (`tsc --noEmit`)
- `npm run build` - build produkcyjny Next.js
- `npm run start` - uruchomienie buildu produkcyjnego
- `npm run ci:check` - pełna bramka jakości (`lint + typecheck + build`)

## Zmienne środowiskowe

Najważniejsze:

- `NEXT_PUBLIC_SITE_URL` - publiczny URL serwisu (canonical/sitemap/robots/metadata).  
  Dla produkcji: `https://drogarozwoju.eu`

Dodatkowe (jeśli używasz AI snippetów lokalnie):

- `GOOGLE_API_KEY` - klucz dla Genkit / Google AI.

Przykład `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://drogarozwoju.eu
GOOGLE_API_KEY=your_key_here
```

## SEO i dalsza rozbudowa

Repozytorium jest przygotowane pod dalsze prace SEO i content:

- rozbudowa o sekcję blog (`Article` JSON-LD per wpis),
- landingi tematyczne pod konkretne intencje użytkowników,
- rozwój sekcji produktowej (np. ebooki, nagrania).

## Blog i publikacja wpisów

Blog działa w oparciu o pliki Markdown w katalogu `content/blog`.

- Lista wpisów jest dostępna pod `/blog`
- Każdy opublikowany wpis ma adres `/blog/[slug]`
- Wzór nowego wpisu znajduje się w `content/blog/_template.md`

Minimalny workflow publikacji:

1. Skopiuj `content/blog/_template.md` do nowego pliku `.md`
2. Uzupełnij `title`, `description`, `date`, `slug`, `tags`
3. Ustaw `published: true`
4. Dodaj treść w Markdown

Wpisy oznaczone jako `published: true` są automatycznie:

- widoczne na liście bloga,
- generowane jako statyczne strony,
- dodawane do `sitemap.xml`,
- wyposażane w metadata SEO i structured data typu `Article`.

## Jakość i workflow

Przed merge do `main` rekomendowany minimalny check:

```bash
npm run ci:check
```
