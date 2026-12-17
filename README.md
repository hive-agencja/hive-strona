# Hive Marketing: strona agencji

Statyczna strona (bez budowania): `index.html` i `kalkulator.html`.

- Hosting: Netlify, projekt `hive-marketing`, domena https://hivemarketing.pl (www i adres hive-marketing.netlify.app przekierowują na nią).
- Formularz kontaktowy: Web3Forms, zgłoszenia na hive.agencja@gmail.com.
- Zmiana na gałęzi `main` publikuje się automatycznie, gdy repo jest podpięte do Netlify.

## SEO

- Każda podstrona ma własny title, description, canonical, Open Graph (obrazek `og-image.png`) i dane strukturalne JSON-LD.
- `sitemap.xml` i `robots.txt` (z linkiem do mapy strony), strona błędu `404.html`, nagłówki w `netlify.toml`.
- Czcionki są na serwerze strony (`/fonts`), bez Google Fonts: szybciej i bez przesyłania IP odwiedzających do Google.

### Adres strony

Główny adres to https://hivemarketing.pl (bez www). Jest wpisany w canonical, og:url, og:image, JSON-LD, `sitemap.xml` i `robots.txt`. Gdyby kiedyś się zmienił, podmień go jednym poleceniem:

```
grep -rl 'https://hivemarketing.pl' --include='*.html' --include='*.xml' --include='*.txt' . | xargs sed -i 's#https://hivemarketing.pl#https://NOWY-ADRES#g'
```

## Telefony i tablety

Wygląd mobilny jest w `mobile.css`, a zachowanie (menu-hamburger, pasek „Cennik / Darmowa rozmowa” na dole ekranu, kropki pod przesuwanymi kartami) w `mobile.js`. Oba pliki są podpięte na każdej podstronie, po stylach głównych. Na komputerze nic się nie zmienia.

## Kalkulator opłacalności

`kalkulator.html` osadza komponent `<hive-kalkulator>` z folderu `hive/`: obliczenia w `hive/zysk.js`, widok w `hive/kalkulator.js`, ceny i dane branżowe w `hive/config.js` (kwoty w groszach). Testy: `node --test tests/kalkulator.test.cjs`.
