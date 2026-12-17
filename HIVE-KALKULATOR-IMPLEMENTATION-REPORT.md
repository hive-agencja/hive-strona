# Nowy kalkulator: raport wdrożenia (podgląd)

Status: podgląd na gałęzi `claude/project-thread-9gihi3`. Nie scalać do `main` przed akceptacją Piotra (scalenie = publikacja na hivemarketing.pl).

## Co się zmieniło
- `kalkulator.html`: stary kalkulator zapytań (formularz `.hk` i skrypt z obiektem `DANE`) zastąpiony komponentem `<hive-kalkulator embedded>` w `<main>`. Zostały nagłówek, menu, stopka, canonical i adres `/kalkulator.html`. Nowy title, description, OG i JSON-LD pod pytanie „Czy reklama mi się opłaci?”.
- `hive/`: pliki komponentu z paczki (config.js, math.js, widget.js, style.css, fonty Manrope z licencją, SVG). Bez zmian w logice.
- `tests/kalkulator.test.cjs`: testy z paczki, ścieżki poprawione na `../hive`.
- `index.html`, `404.html`, `polityka-prywatnosci.html`: link w menu „Czy się opłaci?”, w stopce „Kalkulator opłacalności”; baner na stronie głównej z nowym tekstem.
- `sitemap.xml`: data zmiany kalkulatora.

## Ceny
`hive/config.js` zgadza się z cennikiem strony: Meta 899 zł, Google 499 zł, oba 1 250 zł netto/mies., budżet od 600 zł/platformę, rabat 50% na 3 mies. dla pierwszych 5 firm (`promo.active = true`). Zmiany cen trzeba robić i w `index.html` (#cennik), i w `hive/config.js`.

## Formularz
Formularz kontaktowy jest na stronie głównej, więc „Omów wynik bezpłatnie” otwiera wbudowany dialog (kopiowanie wyniku, e-mail, link do /#kontakt). Nic nie jest wysyłane automatycznie, dane nie trafiają do URL. Analityki na stronie nie ma.

## Sprawdzone
- `node --test tests/kalkulator.test.cjs`: 14/14.
- Przeglądarka (Chromium): 320, 390, 768, 1440 px, bez poziomego przewijania, bez błędów w konsoli, jeden h1.
- 2 000 zł / 150 zł: 14 wizyt, nadwyżka 100 zł, 1 101 zł na reklamę, 899 zł obsługa. Cel 10 wizyt: limit 1 500 zł, w tym 601 zł na reklamę. Pompy ciepła bez porównań. Dialog kontaktu otwiera się.
- Razem z `mobile.css`/`mobile.js` z PR #3: układ działa.

## Niesprawdzone
Wydruk na fizycznej drukarce, Safari/iOS, czytnik ekranu.

## Wycofanie
Revert commita tej zmiany (albo przywrócenie `kalkulator.html` z `main`) i usunięcie folderu `hive/`.
