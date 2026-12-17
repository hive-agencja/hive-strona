# Kalkulator zysku: raport wdrożenia (podgląd)

Status: podgląd na gałęzi `claude/project-thread-9gihi3` (PR #4). Nie scalać do `main` przed akceptacją Piotra (scalenie = publikacja na hivemarketing.pl).

## Co robi
Klient wybiera branżę, kanał (Facebook i Instagram / Google / oba), miesięczny budżet (z obsługą), ile zarabia na jednym nowym kliencie i ilu pytających zostaje klientami (1 na 2, 1 na 3...). Dostaje szacunkowy zysk na czysto, liczbę nowych klientów i zapytań oraz podział budżetu. Gdy dla branży i kanału brak danych z polskich kampanii, pokazuje tylko próg opłacalności (ilu klientów zwraca reklamę).

Wzór: (budżet − obsługa) ÷ koszt zapytania = zapytania; zapytania ÷ „1 na N” = klienci; klienci × zarobek − budżet = zysk. Koszt zapytania: najniższy i najwyższy z przykładów w `hive/config.js` (cases), tylko z polskich kampanii, bez przykładów z `kind: null`. Liczby zaokrąglane w dół.

## Pliki
- `kalkulator.html`: komponent `<hive-kalkulator embedded>`, nowe SEO.
- `hive/zysk.js` (obliczenia), `hive/kalkulator.js` (widok), `hive/config.js` (ceny, branże, przykłady; kwoty w groszach), `hive/style.css`, SVG, fonty Manrope z licencją. Pliki z paczki `widget.js` i `math.js` nie są już używane (usunięte).
- `tests/kalkulator.test.cjs`: 7 testów (`node --test tests/kalkulator.test.cjs`).
- `index.html`: menu, baner i wstawienie wyniku do pola „Coś jeszcze?” w formularzu (przez sessionStorage, tylko w tej karcie; nic nie wysyła się samo).
- `404.html`, `polityka-prywatnosci.html`, `sitemap.xml`: nazwa w menu i data.

## Ceny
Meta 899, Google 499, oba 1 250 zł netto/mies.; zalecany budżet reklamy od 600 zł/platformę; rabat 50% jako pole do zaznaczenia. Zmiana cen: `index.html` (#cennik) i `hive/config.js`.

## Przykładowe wartości
Zarobek na kliencie i „1 na N” to przykłady startowe (oznaczone „Przykład”), nie statystyki. Klient ustawia własne.

## Sprawdzone
Testy 7/7; Chromium 320/390/768/1440 px bez poziomego przewijania i błędów; wszystkie branże; przekazanie wyniku do formularza.

## Wycofanie
Revert commitów PR #4.

## Zmiana 17.12 (PR po #4): szacunek bez danych, opcjonalne „1 na N”
- Decyzja Piotra: przy braku danych kalkulator też szacuje zapytania i klientów. Kolejność źródeł kosztu zapytania (`pickPrices` w `hive/zysk.js`): ta branża i kanał → ta branża, kampanie opisane niepełnie (`kind: null`) → ta branża, drugi kanał → podobna branża (`similar` w config) → środkowa połowa wyników z kanału (inna branża). Wszystko poza pierwszym poziomem ma etykietę „szacunek orientacyjny” i opis w notce pod kalkulatorem. Sekcja „Skąd te liczby?” usunięta (decyzja Piotra).
- „Ilu pytających kupuje” jest teraz opcjonalne (pole do zaznaczenia). Bez zaznaczenia kalkulator przyjmuje przykład z `closeEvery`/`closeEverySector` i pisze to w wyniku.
