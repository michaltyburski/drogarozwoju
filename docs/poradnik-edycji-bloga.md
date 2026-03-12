# Poradnik edycji bloga

Ten poradnik pokazuje krok po kroku, jak edytowac teksty blogowe w repozytorium `drogarozwoju`, jak sprawdzic zmiany lokalnie i jak wypchnac je na GitHub.

## Gdzie sa wpisy blogowe

Wpisy znajduja sie w folderze:

`content/blog`

Przyklady:

- `content/blog/jak-odzyskac-klarownosc-kiedy-nie-wiesz-co-dalej.md`
- `content/blog/jak-podejmowac-trudne-decyzje-bez-paralizu.md`
- `content/blog/co-zrobic-gdy-czujesz-wypalenie-mimo-ze-wszystko-jest-ok.md`
- `content/blog/jak-budowac-pewnosc-siebie-bez-udawania.md`

Kazdy wpis jest zwyklym plikiem Markdown `.md`.

## Jak zbudowany jest wpis

Kazdy plik ma 2 czesci:

### 1. Frontmatter

To blok na gorze pliku, miedzy `---` i `---`.

Przyklad:

```md
---
title: "Jak budowac pewnosc siebie bez udawania"
description: "Jak budowac pewnosc siebie bez zakladania maski i sztucznej przebojowosci?"
date: "2026-03-13"
updatedAt: "2026-03-13"
slug: "jak-budowac-pewnosc-siebie-bez-udawania"
published: true
tags:
  - pewnosc_siebie
  - autentycznosc
  - rozwoj
---
```

### 2. Tresc artykulu

Wszystko pod frontmatter to zwykla tresc wpisu w Markdown.

## Co mozesz bezpiecznie edytowac

Mozesz swobodnie zmieniac:

- `title`
- `description`
- `updatedAt`
- `tags`
- cala tresc wpisu
- polskie znaki
- literowki
- naglowki
- listy
- linki wewnetrzne

## Na co uwazac

Nie zmieniaj bez potrzeby:

- `slug`
- `date`
- `published`

Znaczenie:

- `slug` zmienia adres URL wpisu
- `date` wplywa na kolejnosc wpisow na blogu
- `published: true` oznacza, ze wpis jest widoczny publicznie

Jesli tylko poprawiasz tekst albo polskie znaki, zwykle nie ruszaj `slug`.

## Jak poprawic istniejacy wpis

### Krok 1. Otworz repo lokalnie

Najwygodniej w VS Code albo innym edytorze.

### Krok 2. Otworz folder z wpisami

Wejdz do:

`content/blog`

### Krok 3. Otworz wybrany plik `.md`

Na przyklad:

`content/blog/jak-budowac-pewnosc-siebie-bez-udawania.md`

### Krok 4. Wprowadz zmiany

Mozesz poprawic np.:

- brakujace polskie znaki
- tytul
- opis SEO
- literowki
- kolejnosc akapitow
- naglowki

Przyklad:

Z:

```md
title: "Jak budowac pewnosc siebie bez udawania"
```

Na:

```md
title: "Jak budować pewność siebie bez udawania"
```

I w tresci:

Z:

```md
To dobra wiadomosc, bo taka pewnosc da sie budowac...
```

Na:

```md
To dobra wiadomość, bo taka pewność da się budować...
```

### Krok 5. Zapisz plik

To wystarczy, zeby zmiana byla gotowa lokalnie.

## Jak sprawdzic zmiany lokalnie

W terminalu, w katalogu repo:

```bash
npm run dev
```

Potem otworz w przegladarce:

- `http://127.0.0.1:3000/blog`
- albo konkretny wpis, np.:
  `http://127.0.0.1:3000/blog/jak-budowac-pewnosc-siebie-bez-udawania`

Po zapisaniu pliku `.md` zmiany powinny byc widoczne po odswiezeniu strony.

## Jak opublikowac zmiany przez git

### Krok 1. Sprawdz co zmieniles

```bash
git status
```

### Krok 2. Dodaj zmienione pliki

Jesli edytowales wpisy blogowe:

```bash
git add content/blog
```

Albo konkretny plik:

```bash
git add content/blog/jak-budowac-pewnosc-siebie-bez-udawania.md
```

### Krok 3. Zrob commit

```bash
git commit -m "Poprawki tresci bloga"
```

### Krok 4. Wypchnij zmiany

```bash
git push
```

Jesli pracujesz na branchu:

- wypychasz branch
- potem robisz PR do `main`

## Jak dodac nowy wpis

### Krok 1. Skopiuj szablon

```bash
cp content/blog/_template.md content/blog/moj-nowy-wpis.md
```

### Krok 2. Uzupelnij frontmatter

Przyklad:

```md
---
title: "Jak lepiej stawiac granice"
description: "Praktyczny tekst o tym, jak stawiac granice spokojnie i bez agresji."
date: "2026-03-20"
updatedAt: "2026-03-20"
slug: "jak-lepiej-stawiac-granice"
published: true
tags:
  - granice
  - relacje
  - rozwoj
---
```

### Krok 3. Dodaj tresc wpisu

Najlepiej:

- lead na poczatku
- kilka naglowkow `##`
- listy tam, gdzie pomagaja
- krotkie akapity

### Krok 4. Zapisz plik

### Krok 5. Sprawdz lokalnie

```bash
npm run dev
```

### Krok 6. Dodaj do gita i wypchnij

```bash
git add content/blog/moj-nowy-wpis.md
git commit -m "Dodaj nowy wpis blogowy"
git push
```

## Podstawy Markdown

### Naglowek

```md
## Moj naglowek
```

### Lista

```md
- punkt 1
- punkt 2
- punkt 3
```

### Pogrubienie

```md
**wazne zdanie**
```

### Link do innego wpisu

```md
[Zobacz ten artykul](/blog/jak-podejmowac-trudne-decyzje-bez-paralizu)
```

### Link do strony "O mnie"

```md
[Dowiedz sie wiecej o mnie](/o-mnie)
```

## Najprostszy workflow na co dzien

Jesli chcesz tylko poprawic tekst:

1. Otworz plik w `content/blog`
2. Popraw tresc
3. Zapisz plik
4. Sprawdz lokalnie przez `npm run dev`
5. `git add`
6. `git commit`
7. `git push`

## Dobra praktyka

Przy kazdej wiekszej zmianie tresci warto:

- zaktualizowac `updatedAt`
- zostawic ten sam `slug`, jesli nie chcesz zmieniac adresu wpisu
- sprawdzic wpis lokalnie po zapisaniu

## Podsumowanie

Blog w tym projekcie edytujesz przez zwykle pliki Markdown w `content/blog`.

Nie musisz ruszac kodu React ani Next.js, jesli chcesz:

- poprawic polskie znaki
- zmienic tresc
- poprawic SEO title i description
- dodac nowy artykul

W praktyce Twoj proces wyglada tak:

1. Edytujesz plik `.md`
2. Sprawdzasz lokalnie
3. Commitujesz
4. Pushujesz do gita

