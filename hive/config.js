/* Ceny w groszach. Branża = [nazwa, pakiet, rodzaj sprzedaży, kwota demonstracyjna, przykłady].
   Kwoty demonstracyjne (zarobek na jednym nowym kliencie, z jego powrotami) służą wyłącznie do nauki obsługi i nie pochodzą ze statystyk.
   Dane z publikacji służą tylko do porównania na wyraźne żądanie użytkownika. */
globalThis.HiveConfig = {
  "date": "16.12.2026",
  "email": "hive.agencja@gmail.com",
  "contact": "/#kontakt",
  "pricing": "/#cennik",
  "initialBudget": 200000,
  "initialTarget": 10,
  "promo": {
    "active": true,
    "percent": 50,
    "period": "3 miesiące",
    "terms": "Promocja na 3 miesiące dla pierwszych 5 firm w zamian za zgodę na opis efektów i krótką opinię."
  },
  /* Ilu pytających (średnio) potrzeba na jednego klienta: tylko PRZYKŁAD startowy,
     klient ustawia własną wartość. Nie pochodzi ze statystyk. */
  "closeEvery": {"visit": 2, "fix": 3, "job": 5, "sale": 20, "client": 5},
  /* Wyjątki dla branż (też tylko przykład): telefon do dentysty czy warsztatu to jeszcze nie wizyta. */
  "closeEverySector": {"dent": 4, "car": 4, "broker": 10, "developer": 30, "homes": 30},
  /* Podobna branża, gdy dla danej brak wyników (szacunek orientacyjny). */
  "similar": {"pump": "air", "homes": "developer"},
  "packages": {
    "meta": {
      "name": "Facebook i Instagram",
      "fee": 89900,
      "min": 60000
    },
    "google": {
      "name": "Google",
      "fee": 49900,
      "min": 60000
    },
    "both": {
      "name": "Facebook, Instagram i Google",
      "fee": 125000,
      "min": 120000
    }
  },
  "sectors": {
    "salon": [
      "Salon kosmetyczny",
      "meta",
      "visit",
      45000,
      {
        "meta": [
          "R01",
          "R02",
          "R04"
        ]
      }
    ],
    "dent": [
      "Gabinet stomatologiczny",
      "google",
      "visit",
      40000,
      {
        "google": [
          "R19",
          "R20"
        ]
      }
    ],
    "aesthetic": [
      "Medycyna estetyczna",
      "meta",
      "visit",
      60000,
      {
        "meta": [
          "R03"
        ]
      }
    ],
    "air": [
      "Montaż klimatyzacji",
      "google",
      "job",
      70000,
      {
        "google": [
          "R30"
        ],
        "meta": [
          "R28"
        ]
      }
    ],
    "pump": [
      "Montaż pomp ciepła",
      "google",
      "job",
      150000,
      {}
    ],
    "broker": [
      "Biuro nieruchomości",
      "meta",
      "sale",
      1000000,
      {
        "meta": [
          "R35",
          "R37"
        ]
      }
    ],
    "developer": [
      "Deweloper mieszkań",
      "meta",
      "sale",
      1000000,
      {
        "meta": [
          "R42"
        ]
      }
    ],
    "homes": [
      "Budowa domów",
      "google",
      "job",
      1000000,
      {
        "google": [
          "R47"
        ]
      }
    ],
    "car": [
      "Warsztat samochodowy",
      "google",
      "fix",
      20000,
      {
        "google": [
          "R32",
          "R33"
        ]
      }
    ],
    "other": [
      "Inna branża",
      "google",
      "client",
      15000,
      {}
    ]
  },
  "cases": {
    "R01": {
      "title": "Zabiegi na skórę",
      "unit": "rezerwację",
      "desc": "3 gabinety wydały łącznie 3 601 zł. Na 91 zgłoszeń przypadło 58 rezerwacji.",
      "kind": "rezerwacje",
      "caveat": "Rezerwacja nie potwierdza, że klient przyszedł i zapłacił.",
      "period": "III-X 2026, odczyt 17.10.2026",
      "price": 6209,
      "publisher": "Partner Wzrostu",
      "url": "https://partnerwzrostu.pl/ile-kosztuje-reklama-salonu-na-facebooku/",
      "source_id": "S04"
    },
    "R02": {
      "title": "Zabiegi laserowe",
      "unit": "rezerwację",
      "desc": "2 placówki wydały 7 671 zł. Ze 101 zgłoszeń 52 zakończyły się rezerwacją.",
      "kind": "rezerwacje",
      "caveat": "Część osób może odwołać wizytę.",
      "period": "III-X 2026, odczyt 17.10.2026",
      "price": 14752,
      "publisher": "Partner Wzrostu",
      "url": "https://partnerwzrostu.pl/ile-kosztuje-reklama-salonu-na-facebooku/",
      "source_id": "S04"
    },
    "R04": {
      "title": "Zabiegi na ciało",
      "unit": "rezerwację",
      "desc": "3 placówki wydały 2 600 zł. Na 64 zgłoszenia przypadło 20 rezerwacji.",
      "kind": "rezerwacje",
      "caveat": "Brakuje informacji, ile osób zapłaciło za zabieg.",
      "period": "III-X 2026, odczyt 17.10.2026",
      "price": 13000,
      "publisher": "Partner Wzrostu",
      "url": "https://partnerwzrostu.pl/ile-kosztuje-reklama-salonu-na-facebooku/",
      "source_id": "S04"
    },
    "R03": {
      "title": "Iniekcje i inne zabiegi estetyczne",
      "unit": "rezerwację",
      "desc": "2 placówki wydały 6 147 zł. Spośród 168 zgłoszeń 46 zakończyło się rezerwacją.",
      "kind": "rezerwacje",
      "caveat": "To umówione terminy. Placówki nie podały liczby opłaconych wizyt.",
      "period": "III-X 2026, odczyt 17.10.2026",
      "price": 13363,
      "publisher": "Partner Wzrostu",
      "url": "https://partnerwzrostu.pl/ile-kosztuje-reklama-salonu-na-facebooku/",
      "source_id": "S04"
    },
    "R19": {
      "title": "Gabinet w Szczecinie",
      "unit": "kontakt",
      "desc": "Przy wydatku 3 028,22 zł gabinet odnotował 97 telefonów i 11 formularzy.",
      "kind": "kontakty",
      "caveat": "Jedna osoba może kontaktować się kilka razy. Brakuje liczby opłaconych wizyt.",
      "period": "VII 2026",
      "price": 2804,
      "publisher": "Let Grow",
      "url": "https://letgrow.pl/case-study-dr-gajda-klinika-stomatologiczna/",
      "source_id": "S13"
    },
    "R20": {
      "title": "Gabinet w Warszawie",
      "unit": "kontakt",
      "desc": "Za około 7 800 zł gabinet zebrał 547 zgłoszeń, głównie telefonicznych.",
      "kind": "kontakty",
      "caveat": "Autor nie podaje, ile osób odwiedziło gabinet.",
      "period": "20.09 - 19.10.2026",
      "price": 1426,
      "publisher": "Advertsy",
      "url": "https://advertsy.pl/blog/reklama-gabinetu-stomatologicznego/",
      "source_id": "S14"
    },
    "R28": {
      "title": "Osoby pytające o montaż",
      "unit": "formularz",
      "desc": "W badanej grupie zebrano 50 formularzy z Facebooka i Instagrama w ciągu roku.",
      "kind": "formularze",
      "caveat": "To mała próba. Zgłoszenie nie oznacza zlecenia montażu.",
      "period": "23.11.2025 - 21.11.2026",
      "price": 1700,
      "publisher": "Efekto",
      "url": "https://efekto.ai/pl/barometr/klimatyzacja",
      "source_id": "S21"
    },
    "R30": {
      "title": "Pytania o klimatyzację",
      "unit": "zapytanie",
      "desc": "Firma przeznaczała na reklamy Google ok. 7 000 zł miesięcznie. Podany koszt dotyczy zapytania. Nie znamy dokładnej liczby zgłoszeń.",
      "kind": null,
      "caveat": "Traktuj to jako przykład jednej firmy montażowej.",
      "period": "4 miesiące opisane bez dat",
      "price": 6300,
      "publisher": "PromoElite",
      "url": "https://promoelite.pl/case-study/branza-oze/",
      "source_id": "S23"
    },
    "R35": {
      "title": "Pozyskiwanie właścicieli",
      "unit": "formularz",
      "desc": "W ciągu roku zebrano 650 formularzy od osób zainteresowanych sprzedażą nieruchomości.",
      "kind": "formularze",
      "caveat": "To jeszcze nie umowa pośrednictwa ani prowizja.",
      "period": "23.11.2025 - 21.11.2026",
      "price": 7900,
      "publisher": "Efekto",
      "url": "https://efekto.ai/pl/barometr/biura-nieruchomosci",
      "source_id": "S27"
    },
    "R37": {
      "title": "Kampanie dwóch biur",
      "unit": "zgłoszenie",
      "desc": "Dwa biura wydały 47 003 zł i zebrały 275 zgłoszeń od sprzedających.",
      "kind": "kontakty",
      "caveat": "Pozyskanie właściciela nie oznacza zamknięcia transakcji.",
      "period": "12 miesięcy, raport X 2026",
      "price": 17092,
      "publisher": "ImmoCRM",
      "url": "https://immocrm.pl/blog/ile-kosztuje-lead-w-nieruchomosciach/",
      "source_id": "S28"
    },
    "R42": {
      "title": "Mieszkania z rynku pierwotnego",
      "unit": "zgłoszenie",
      "desc": "W kampaniach jednego biura odnotowano 696 kontaktów od osób zainteresowanych zakupem.",
      "kind": "kontakty",
      "caveat": "Nie wiadomo, ile osób kupiło mieszkanie.",
      "period": "12 miesięcy, raport X 2026",
      "price": 1600,
      "publisher": "ImmoCRM",
      "url": "https://immocrm.pl/blog/ile-kosztuje-lead-w-nieruchomosciach/",
      "source_id": "S28"
    },
    "R47": {
      "title": "Domy modułowe",
      "unit": "formularz",
      "desc": "Firma wydała 9 062 zł i zebrała na stronie 194 formularze od osób pytających o konkretny model domu.",
      "kind": null,
      "caveat": "Nie znamy dat kampanii ani liczby podpisanych umów.",
      "period": "3 miesiące, bez dokładnych dat",
      "price": 4671,
      "publisher": "Efectownia",
      "url": "https://efectownia.pl/case-study-google-ads-loftowe-domy/",
      "source_id": "S32"
    },
    "R32": {
      "title": "Warsztat w Krakowie",
      "unit": "próbę połączenia",
      "desc": "Przy wydatkach ok. 2 400 zł miesięcznie w ciągu roku zarejestrowano 1 240 połączeń z reklam.",
      "kind": "telefony",
      "caveat": "Wliczono także telefony nieodebrane. Liczba napraw pozostaje nieznana.",
      "period": "XI 2025 - X 2026",
      "price": 2300,
      "publisher": "Digad",
      "url": "https://digad.pl/ile-zarabia-warsztat-samochodowy/",
      "source_id": "S25"
    },
    "R33": {
      "title": "Warsztat pod Szczecinem",
      "unit": "próbę połączenia",
      "desc": "Reklama kosztowała ok. 850 zł miesięcznie. W ciągu roku odnotowano 1 265 prób połączenia z reklamy.",
      "kind": "telefony",
      "caveat": "Nie każdy telefon został odebrany lub zakończył się zleceniem.",
      "period": "XI 2025 - X 2026",
      "price": 800,
      "publisher": "Digad",
      "url": "https://digad.pl/ile-zarabia-warsztat-samochodowy/",
      "source_id": "S25"
    }
  }
};
