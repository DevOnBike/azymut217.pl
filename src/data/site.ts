/**
 * Wszystkie dane, które zmieniają się bez zmiany wyglądu strony.
 *
 * Jak edytować: wyszukaj „[UZUPEŁNIJ” i zastąp cały znacznik razem z nawiasami.
 * Pola opisane jako liczba wpisuj bez cudzysłowu, np. maxGuests: 4.
 * `npm run build` wypisze strony, na których coś jeszcze zostało.
 */
import type { Coordinates } from '@/lib/geo';
import { isFilled, type Fillable } from '@/lib/fillable';

export const site = {
  name: 'Azymut 217',
  url: 'https://azymut217.pl',
  description:
    'Apartament na wynajem krótkoterminowy i workation w ponadstuletniej kamienicy w Kowarach, z balkonem i widokiem na Śnieżkę.',
};

/* ----------------------------------------------------------------- Otwarcie */

/**
 * Dopóki isOpen ma wartość false, strona zapowiada otwarcie: pasek na górze każdej podstrony, bez cennika,
 * regulaminu, ilustracji zastępczych i znaczników [UZUPEŁNIJ]. W dniu startu rezerwacji wpisz true.
 */
export const opening = {
  isOpen: false,
  /** Dokończenie zdania „Otwarcie planujemy …”. */
  planned: 'w połowie 2027 roku',
  /** Dzień, do którego odlicza zegar na stronie głównej. Na razie środek roku; zmień, gdy ustalisz datę. */
  countdownTo: '2027-07-01',
};

/* ------------------------------------------------------------------ Kontakt */

export const contact = {
  /** Z numerem kierunkowym, np. '+48 600 700 800'. */
  phone: '[UZUPEŁNIJ: numer telefonu]',
  email: 'kontakt@azymut217.pl',
  /** Z numerem kierunkowym, np. '+48 600 700 800'. */
  whatsapp: '[UZUPEŁNIJ: numer WhatsApp]',
  /** Kiedy odbierasz telefon. */
  hours: '[UZUPEŁNIJ: np. codziennie 9:00–20:00]',
};

/* -------------------------------------------------------------- Lokalizacja */

export const location: {
  town: string;
  region: string;
  postalCode: string;
  street: Fillable<string>;
  coordinates: Fillable<Coordinates>;
  mapsUrl: string;
} = {
  town: 'Kowary',
  region: 'Karkonosze',
  postalCode: '58-530',
  street: 'ul. Jeleniogórska 32',
  /** Co najmniej 5 miejsc po przecinku: { lat: 50.12345, lng: 15.12345 }. Potrzebne do danych strukturalnych. */
  coordinates: { lat: 50.80371, lng: 15.82162 },
  /** Wyszukiwanie adresu. Możesz podmienić na link „Udostępnij” z Google Maps. */
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jeleniog%C3%B3rska%2032%2C%2058-530%20Kowary',
};

/* --------------------------------------------------------------- Apartament */

export const property: {
  areaM2: Fillable<number>;
  roomCount: Fillable<number>;
  bedroomCount: Fillable<number>;
  maxGuests: Fillable<number>;
  wifiSpeed: Fillable<string>;
  registrationId: string;
} = {
  /** Liczba, np. 80 */
  areaM2: 80,
  /** Liczba, np. 3 */
  roomCount: 3,
  /** Liczba, np. 2 */
  bedroomCount: 2,
  /** Liczba, np. 4 */
  maxGuests: 6,
  /** Zmierzona prędkość, np. '300/100 Mb/s' */
  wifiSpeed: '[UZUPEŁNIJ: zmierzona prędkość, np. 300/100 Mb/s]',
  /** Stały identyfikator obiektu w danych strukturalnych. Nie zmieniaj go po publikacji. */
  registrationId: 'azymut217-kowary',
};

export const keyFacts = [
  {
    title:
      opening.isOpen || isFilled(property.maxGuests)
        ? `${property.areaM2} m², do ${property.maxGuests} osób`
        : `${property.areaM2} m²`,
    text: 'Wynajmujesz cały apartament, nie pokój w pensjonacie.',
  },
  {
    title: 'Wi-Fi i strefa pracy',
    text:
      opening.isOpen || isFilled(property.wifiSpeed)
        ? `Osobne miejsce do pracy i łącze ${property.wifiSpeed}.`
        : 'Osobne miejsce do pracy, w którym da się spędzić cały dzień.',
  },
  {
    title: 'Miejsce na rowery i narty',
    text: 'Sprzęt trzymasz w apartamencie, nie w samochodzie.',
  },
  {
    title: 'Spokojna lokalizacja w Kowarach',
    text: 'Karpacz jest 8 km stąd: wystarczająco blisko na wycieczkę, wystarczająco daleko od tłumu.',
  },
  {
    title: 'Samodzielne zameldowanie',
    text: 'Instrukcję wejścia dostajesz przed przyjazdem. Nie trzeba umawiać się na przekazanie kluczy.',
  },
  {
    title: 'Ponadstuletnia kamienica',
    text: 'Odnowiona elewacja, nowe wnętrze i zachowany charakter budynku.',
  },
];

export const rooms = [
  {
    name: 'Salon',
    description: '20 m², z rozkładaną sofą dla 2 osób, telewizorem i ozdobnym kominkiem.',
  },
  {
    name: 'Balkon',
    description: 'Wyjście z salonu i widok na Śnieżkę, najwyższy szczyt Karkonoszy.',
    details: '[UZUPEŁNIJ: powierzchnia balkonu, meble]',
  },
  {
    name: 'Kuchnia',
    description:
      '16 m², osobne pomieszczenie ze stołem dla 6 osób. W środku płyta grzewcza, piekarnik, lodówka z zamrażarką, zmywarka i ekspres do kawy.',
  },
  {
    name: 'Dwie sypialnie',
    description: 'Oddzielne pokoje, każdy dla 2 osób, razem 22 m².',
    details: '[UZUPEŁNIJ: rozmiar łóżek w każdej sypialni, strona świata]',
  },
  {
    name: 'Łazienka',
    description: 'Jedna, z prysznicem, do wyłącznego użytku gości apartamentu.',
  },
  {
    name: 'Pralnia',
    description: 'Osobne pomieszczenie z pralką.',
  },
  {
    name: 'Przedpokój i strefa sprzętowa',
    description: 'Miejsce, w którym zdejmujesz mokre buty i odstawiasz sprzęt po dniu w górach. Rowery i narty zostają w apartamencie.',
    details: '[UZUPEŁNIJ: ile rowerów i par nart się mieści]',
  },
];

/** Wyposażenie potwierdzone przez właściciela. Usuń to, czego nie ma, dopisz to, co doszło. */
export const amenities = [
  {
    category: 'Kuchnia',
    items: ['Płyta grzewcza i piekarnik', 'Lodówka z zamrażarką', 'Zmywarka', 'Czajnik i ekspres do kawy', 'Naczynia, garnki i sztućce', 'Stół dla 6 osób'],
  },
  {
    category: 'Salon',
    items: ['Rozkładana sofa dla 2 osób', 'Telewizor', 'Ozdobny kominek'],
  },
  {
    category: 'Praca zdalna',
    items: ['Biurko i krzesło do pracy', 'Wi-Fi w całym apartamencie', 'Gniazdka przy biurku', 'Lampa do pracy'],
  },
  {
    category: 'Łazienka i pralnia',
    items: ['Prysznic', 'Ręczniki', 'Suszarka do włosów', 'Pralka', 'Podstawowe kosmetyki'],
  },
  {
    category: 'Rowery i narty',
    items: ['Bezpieczne miejsce na sprzęt', 'Miejsce do suszenia butów i ubrań', 'Podstawowe narzędzia rowerowe'],
  },
  {
    category: 'Komfort',
    items: ['Pościel w cenie', 'Ogrzewanie z regulacją', 'Zasłony zaciemniające', 'Żelazko i deska do prasowania'],
  },
];

/* ------------------------------------------------------------ Zasady pobytu */

export const rules = {
  checkIn: 'od 16:00',
  checkOut: 'do 10:00',
  quietHours: '22:00–6:00',
  smoking: 'W całym apartamencie obowiązuje zakaz palenia, także papierosów elektronicznych.',
  pets: 'tak, po wcześniejszym uzgodnieniu',
  parking: 'bezpłatnie, na podwórku z tyłu budynku albo przy ulicy',
};

/* ------------------------------------------------------- Rezerwacja i cennik */

/** Warunki rezerwacji bezpośrednich. Rezerwacje przez Booking.com mają osobne warunki, ustawiane w tamtym serwisie. */
export const booking = {
  /** Np. '30%' */
  deposit: '30%',
  /** Np. '3 dni' */
  depositDeadline: '3 dni',
  /** Np. '7 dni' */
  balanceDeadline: '7 dni',
  cancellation: 'do 14 dni przed przyjazdem oddajemy cały zadatek, później zadatek przepada',
  invoice: 'Tak, wystawiamy fakturę. Dane do faktury podaj przy rezerwacji.',
};

export const bookingSteps = [
  {
    title: 'Zapytanie o termin',
    text: 'Zadzwoń albo napisz. Podaj daty, liczbę osób i to, czy przyjeżdżasz z rowerami lub nartami.',
  },
  {
    title: 'Potwierdzenie i zadatek',
    text: `Potwierdzamy wolny termin i cenę całego pobytu. Rezerwacja jest wiążąca po wpłacie zadatku w wysokości ${booking.deposit}.`,
  },
  {
    title: 'Instrukcja zameldowania',
    text: 'Przed przyjazdem dostajesz wiadomość z adresem, miejscem parkowania i sposobem wejścia do apartamentu.',
  },
];

/** Podziału na sezony i kwot nie ma w kodzie stron, więc możesz dodać lub usunąć pozycję. */
export const pricing = {
  note: 'Ceny orientacyjne za cały apartament za dobę. Dokładną kwotę za cały pobyt podajemy w odpowiedzi na zapytanie.',
  /** Co gość dostaje w cenie doby. Opłata miejscowa: sprawdź w Urzędzie Miejskim, czy Kowary ją pobierają. */
  included: 'sprzątanie końcowe, pościel, ręczniki i media',
  seasons: [
    {
      name: 'Sezon niski',
      period: 'Marzec, kwiecień, listopad i początek grudnia',
      price: '[UZUPEŁNIJ: od … zł]',
      minNights: '[UZUPEŁNIJ: np. 2 noce]',
    },
    {
      name: 'Sezon wysoki',
      period: 'Ferie zimowe, wakacje i jesienne weekendy',
      price: '[UZUPEŁNIJ: od … zł]',
      minNights: '[UZUPEŁNIJ: np. 3 noce]',
    },
    {
      name: 'Święta i długie weekendy',
      period: 'Boże Narodzenie, sylwester, Wielkanoc, majówka, Boże Ciało',
      price: '[UZUPEŁNIJ: od … zł]',
      minNights: '[UZUPEŁNIJ: np. 4 noce]',
    },
  ],
};

/**
 * Kalendarz rezerwacji online (BedBooking, IdoBooking i podobne).
 * Wklej adres ramki (iframe) od dostawcy i ustaw enabled: true. Ramka ładuje się dopiero po kliknięciu,
 * więc przed zgodą gościa strona nie łączy się z zewnętrznym serwerem.
 */
export const bookingWidget = {
  enabled: false,
  provider: 'BedBooking',
  iframeUrl: '',
  height: 640,
};

export const faq = [
  {
    question: 'Gdzie zaparkuję samochód?',
    answer: `Samochód zostawisz ${rules.parking}.`,
  },
  {
    question: 'Czy da się tu pracować zdalnie?',
    answer: `Tak. W apartamencie jest osobne miejsce do pracy i Wi-Fi. Zmierzona prędkość łącza: ${property.wifiSpeed}.`,
  },
  {
    question: 'Gdzie zostawię rower albo narty?',
    answer:
      'W apartamencie, więc nie trzeba trzymać sprzętu w samochodzie. W zapytaniu napisz, ile rowerów lub par nart przywozisz.',
  },
  {
    question: 'Jak wygląda zameldowanie?',
    answer:
      'Meldujesz się samodzielnie. Przed przyjazdem dostajesz wiadomość z instrukcją wejścia, więc nie musisz dopasowywać godziny przyjazdu do gospodarza.',
  },
  {
    question: 'Od której jest zameldowanie i do której trzeba się wymeldować?',
    answer: `Zameldowanie: ${rules.checkIn}. Wymeldowanie: ${rules.checkOut}. Inne godziny wymagają wcześniejszego uzgodnienia.`,
  },
  {
    question: 'Ile wynosi zadatek i co, jeśli odwołam przyjazd?',
    answer: `Zadatek to ${booking.deposit} ceny pobytu. Zasady odwołania: ${booking.cancellation}.`,
  },
  {
    question: 'Czy mogę zarezerwować przez Booking.com?',
    answer:
      'Tak. Taka rezerwacja ma osobne warunki, podane w ofercie na Booking.com. Warunki z tej strony dotyczą rezerwacji bezpośrednich.',
  },
  {
    question: 'Czy dostanę rachunek lub fakturę?',
    answer: booking.invoice,
  },
];

/* ------------------------------------------------------------------ Okolica */

/**
 * Punkt, od którego liczone są wszystkie odległości i azymuty w serwisie: budynek przy Jeleniogórskiej 32.
 * Samochodem: średnia z tras, które proponuje Google Maps, bez korków. Pieszo po mieście: sieć dróg OpenStreetMap, 4,5 km/h.
 * Czasy szlaków: mapa-turystyczna.pl. Sprawdzone 31.12.2026.
 */
export const origin: Coordinates = { lat: 50.80371, lng: 15.82162 };

export interface Place {
  id: string;
  name: string;
  coordinates: Coordinates;
  travel: string;
  note?: string;
  /** Miejsce na stronie głównej. */
  featured?: boolean;
  /** Po której stronie punktu stoi podpis na róży azymutów; brak pola oznacza, że punktu na niej nie ma. */
  dial?: 'left' | 'right';
}

export const places: Place[] = [
  {
    id: 'karpacz',
    name: 'Karpacz, centrum',
    coordinates: { lat: 50.7747, lng: 15.756 },
    travel: '8 km drogą, ok. 12 min samochodem',
    featured: true,
    dial: 'left',
  },
  {
    id: 'okraj',
    name: 'Przełęcz Okraj',
    coordinates: { lat: 50.74688, lng: 15.82367 },
    travel: '15 km drogą, ok. 19 min samochodem',
    note: 'początek szlaków na Skalny Stół i Śnieżkę',
    featured: true,
    dial: 'right',
  },
  {
    id: 'skalny-stol',
    name: 'Skalny Stół',
    coordinates: { lat: 50.75292, lng: 15.79216 },
    travel: '1 godz. 15 min pieszo z Okraju',
    note: 'ok. 1280 m n.p.m.',
  },
  {
    id: 'sniezka',
    name: 'Śnieżka',
    coordinates: { lat: 50.73603, lng: 15.73961 },
    travel: '3 godz. 15 min pieszo z Okraju',
    note: '1603 m n.p.m., 8 km w jedną stronę',
    featured: true,
    dial: 'left',
  },
  {
    id: 'rudawy',
    name: 'Rudawy Janowickie, Przełęcz Karpnicka',
    coordinates: { lat: 50.86026, lng: 15.87868 },
    travel: '12 km drogą, ok. 17 min samochodem',
    note: 'wejście na Sokolik i Krzyżną Górę',
    featured: true,
  },
  {
    id: 'sokolik',
    name: 'Sokolik',
    coordinates: { lat: 50.86979, lng: 15.86988 },
    travel: '30 min pieszo z Przełęczy Karpnickiej',
    note: 'skała widokowa w Rudawach Janowickich',
    dial: 'right',
  },
  {
    id: 'skalnik',
    name: 'Skalnik',
    coordinates: { lat: 50.80848, lng: 15.90006 },
    travel: 'pieszo, ok. 7 km w jedną stronę',
    note: '945 m n.p.m., najwyższy szczyt Rudaw Janowickich',
    dial: 'right',
  },
  {
    id: 'jelenia-gora',
    name: 'Jelenia Góra, dworzec',
    coordinates: { lat: 50.9027, lng: 15.756 },
    travel: '15 km drogą, ok. 19 min samochodem',
    note: 'najbliższy duży dworzec kolejowy',
    featured: true,
    dial: 'left',
  },
];

export interface GuideItem {
  name: string;
  meta: string;
  text: string;
  link?: { href: string; label: string };
}

export const hiking: GuideItem[] = [
  {
    name: 'Kowary – Przełęcz Okraj',
    meta: '7,2 km, ok. 2 godz. 50 min',
    text: 'Szlak zaczyna się w centrum miasta, przy kościele, ok. 20 min pieszo od apartamentu. Prowadzą kolejno żółte, zielone i znów żółte znaki. Cała droga jest pod górę, więc dobrze zaplanować ją na początek dnia.',
    link: { href: 'https://mapa-turystyczna.pl/route/3gk8b', label: 'Przebieg na mapa-turystyczna.pl' },
  },
  {
    name: 'Przełęcz Okraj – Skalny Stół',
    meta: '2,8 km, ok. 1 godz. 15 min',
    text: 'Najkrótsza droga na grań z okolic Kowar. Niebieski szlak jest co roku zamykany co najmniej od 15 marca do 31 maja, dla ochrony przyrody. Wtedy można wejść czerwonym przez Sowią Przełęcz, co zajmuje ok. 1 godz. 25 min.',
  },
  {
    name: 'Przełęcz Okraj – Śnieżka',
    meta: '8 km w jedną stronę, ok. 3 godz. 15 min',
    text: 'Dojście granicznym grzbietem przez Skalny Stół, Sowią Przełęcz i schronisko Jelenka. 720 m podejścia, ale rozłożone na całą trasę. Na szczycie jest zwykle o kilka stopni chłodniej niż w mieście i często mocno wieje.',
    link: { href: 'https://mapa-turystyczna.pl/route/3ndip', label: 'Przebieg na mapa-turystyczna.pl' },
  },
  {
    name: 'Sokolik i Krzyżna Góra',
    meta: 'Przełęcz Karpnicka, 12 km drogą, ok. 17 min samochodem',
    text: 'Dwie skały widokowe ok. 2 km od przełęczy i schronisko Szwajcarka po drodze. Dobry wybór na pół dnia albo na dzień, w którym w Karkonoszach leży chmura.',
  },
];

export const hikingNote =
  'Wstęp do Karkonoskiego Parku Narodowego jest płatny, a część szlaków jest zamknięta dla psów, w tym odcinek z Okraju na Skalny Stół. Aktualne zamknięcia publikuje park.';

export const cycling: GuideItem[] = [
  {
    name: 'Pasmo Rowerowe Olbrzymy',
    meta: 'Przesieka, 17 km, ok. 24 min samochodem',
    text: 'Około 70 km ścieżek MTB w dwóch częściach: przy Przesiece i przy Piechowicach. Część przy Przesiece jest łatwiejsza, ale odcinek Czart wymaga dobrej techniki.',
  },
  {
    name: 'Podjazd na Przełęcz Okraj',
    meta: '15 km od apartamentu, ok. 600 m w górę',
    text: 'Asfaltowy podjazd na 1046 m n.p.m. Na górze jest schronisko, a dalej droga schodzi do czeskiej Małej Upy.',
  },
  {
    name: 'Trasa gospodarza',
    meta: '[UZUPEŁNIJ: długość i czas]',
    text: '[UZUPEŁNIJ: sprawdzona pętla rowerowa spod drzwi apartamentu, z opisem nawierzchni]',
  },
];

export const winter: GuideItem[] = [
  {
    name: 'Winterpol Biały Jar, Karpacz',
    meta: '10 km, ok. 17 min samochodem',
    text: 'Trzy trasy o długości 600, 800 i 1100 m, najdłuższa jest niebieska. Dwie są oświetlone, więc pojeździsz też wieczorem. Na górę wozi sześcioosobowa kolej krzesełkowa, a do nauki jest osobny stok z wyciągiem.',
    link: { href: 'https://winterpol.eu/pogoda-karpacz', label: 'Warunki na stronie ośrodka' },
  },
  {
    name: 'Karpacz Ski Arena, Kopa',
    meta: '12 km, ok. 20 min samochodem',
    text: 'Trasy od 700 do 1500 m i łatwy stok do nauki. Główna kolej krzesełkowa ma niecałe 2,3 km i kończy się na wysokości 1377 m. Przy silnym wietrze kolej staje, więc rano sprawdź warunki.',
    link: { href: 'https://karpaczskiarena.pl/', label: 'Warunki na stronie ośrodka' },
  },
  {
    name: 'SKiMU, Mała Upa',
    meta: '15 km, ok. 20 min samochodem, Czechy',
    text: 'Ośrodek tuż za Przełęczą Okraj, z 13 trasami zjazdowymi. Dla biegaczy są trzy trasy o łącznej długości 13 km.',
    link: { href: 'https://www.skimu.cz/pl/', label: 'Warunki na stronie ośrodka' },
  },
];

export const townSights: GuideItem[] = [
  {
    name: 'Muzeum Sentymentów',
    meta: 'ul. Zamkowa 9, ok. 15 min pieszo',
    text: '17 pokoi tematycznych w dawnej fabryce dywanów, razem ok. 1000 m². Od maja do października czynne codziennie, od listopada do kwietnia w weekendy, a w ferie znów codziennie. Budynek nie jest ogrzewany.',
    link: { href: 'https://muzeumsentymentow.pl/', label: 'Godziny i bilety' },
  },
  {
    name: 'Park Miniatur Zabytków Dolnego Śląska',
    meta: 'ul. Zamkowa 9, ok. 20 min pieszo',
    text: 'Modele dolnośląskich zamków, pałaców i kamienic w skali 1:25. Czynny przez cały rok, codziennie w godzinach 10:00–16:00.',
    link: { href: 'https://www.park-miniatur.com/pl/informacje-i-ceny/', label: 'Godziny i bilety' },
  },
  {
    name: 'Starówka i Dom Tradycji',
    meta: 'ul. 1 Maja i ul. Górnicza 1, ok. 20 min pieszo',
    text: 'Deptak z odnowionymi kamienicami i ratuszem, a kilka kroków dalej małe muzeum o górniczej historii miasta. Muzeum jest bezpłatne, czynne we wtorki, czwartki i soboty 11:00–15:00, a w wakacje i ferie codziennie.',
    link: { href: 'https://turysta.kowary.pl/atrakcje_turystyczne/dom-tradycji-miasta-kowary/', label: 'Godziny na stronie miasta' },
  },
  {
    name: 'Sztolnie Kowary',
    meta: 'ul. Podgórze 48, 7 km, ok. 11 min samochodem',
    text: 'Kopalnia Liczyrzepa: 1200 m oświetlonej trasy podziemnej, ok. godziny z przewodnikiem. Wejścia codziennie, co godzinę od 10:00 do 16:00.',
    link: { href: 'https://kopalniauranu.pl/', label: 'Godziny i bilety' },
  },
  {
    name: 'Kopalnia Podgórze',
    meta: 'ul. Podgórze 54, 8 km, ok. 14 min samochodem',
    text: 'Druga z kowarskich kopalni uranu, z trasą podziemną o długości 1600 m. Zwiedzanie z przewodnikiem trwa ok. 80 minut. W środku jest ok. 8°C, więc kurtka przyda się także latem.',
    link: { href: 'https://www.kopalniapodgorze.pl/', label: 'Godziny i bilety' },
  },
];

export const nearbySights: GuideItem[] = [
  {
    name: 'Park w Bukowcu',
    meta: '3 km, ok. 6 min samochodem',
    text: 'Park krajobrazowy przy pałacu hrabiego Redena: stawy, herbaciarnia, opactwo i wieża widokowa. Wstęp do parku jest bezpłatny, a na spokojny spacer potrzeba 2–3 godzin.',
  },
  {
    name: 'Western City, Ścięgny',
    meta: '7 km, ok. 11 min samochodem',
    text: 'Park rozrywki w stylu Dzikiego Zachodu, najlepszy z dziećmi. Przed wyjazdem sprawdź godziny na stronie parku.',
    link: { href: 'https://western.com.pl/', label: 'Godziny i bilety' },
  },
  {
    name: 'Muzeum Zabawek, Karpacz',
    meta: 'ul. Kolejowa 3, 7 km, ok. 11 min samochodem',
    text: 'Około 300 lat historii zabawki w budynku dawnego dworca. Czynne od wtorku do piątku 9:00–16:30, w weekendy 10:00–17:30. W poniedziałki zamknięte.',
    link: { href: 'https://muzeumzabawek.pl/', label: 'Godziny i bilety' },
  },
  {
    name: 'Karkonoskie Tajemnice, Karpacz',
    meta: 'ul. Mickiewicza 1a, 9 km, ok. 15 min samochodem',
    text: 'Multimedialna wystawa w podziemiach o Duchu Gór i karkonoskich legendach. Czynna codziennie 10:00–18:00, dobra na deszczowy dzień.',
    link: { href: 'https://karkonoskietajemnice.pl/', label: 'Godziny i bilety' },
  },
  {
    name: 'Świątynia Wang, Karpacz',
    meta: 'ul. Na Śnieżkę 8, 13 km, ok. 22 min samochodem',
    text: 'Kościół z XII wieku w górnej części Karpacza. Od 15 kwietnia do 31 października można go zwiedzać 9:00–18:00, w pozostałych miesiącach do 17:00. W niedziele i święta wejście jest po 11:30.',
    link: { href: 'https://wang.com.pl/', label: 'Godziny i bilety' },
  },
];

export const practical = [
  { name: 'Ameryka Restobar', detail: 'ul. Jeleniogórska 2a, burgery i dania z grilla', time: 'ok. 12 min pieszo' },
  { name: 'Netto', detail: 'ul. Dworcowa 15', time: 'ok. 13 min pieszo' },
  { name: 'Apteka Śnieżka', detail: 'w drodze do centrum', time: 'ok. 17 min pieszo' },
  { name: 'Zajazd Przywodzie', detail: 'ul. Rzemieślnicza 1b, kuchnia polska', time: 'ok. 18 min pieszo' },
  { name: 'Biedronka', detail: 'ul. Matejki 3', time: 'ok. 21 min pieszo' },
  { name: 'Smaki Natury', detail: 'ul. 1 Maja 4, restauracja przy ratuszu', time: 'ok. 21 min pieszo' },
  { name: 'Carrefour Market', detail: 'ul. Staszica 20', time: 'ok. 23 min pieszo' },
  { name: 'Dino', detail: 'ul. Jagiellończyka 1', time: 'ok. 24 min pieszo' },
  { name: 'Piekarnia', detail: '[UZUPEŁNIJ: polecana piekarnia i godziny]', time: '[UZUPEŁNIJ]' },
];

/* ------------------------------------------------------------ Dane prawne */

export const legal = {
  /** Imię i nazwisko lub nazwa firmy, adres, NIP jeśli dotyczy. */
  controller: 'Sharp IT, Maciej Rychter',
  /** Numer z Centralnego Wykazu Turystycznych Obiektów Noclegowych. Pokazuje go stopka każdej podstrony. */
  cwton: '[UZUPEŁNIJ: numer CWTON]',
  updatedAt: '1 stycznia 2027',
  /** Po jakim czasie kasujesz wiadomości, z których nie było rezerwacji. */
  inquiryRetention: '12 miesięcy od ostatniej wiadomości',
};
