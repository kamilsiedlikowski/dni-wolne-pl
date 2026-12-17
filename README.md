# Dni wolne od pracy w Polsce – kalendarz ICS i JSON (2025–2030)

Gotowe pliki z polskimi dniami ustawowo wolnymi od pracy. Kalendarz importujesz do Google Calendar, Apple Calendar albo Outlooka. Dane JSON przydadzą się w aplikacjach, grafikach pracy i systemach kadrowych.

**Opis świąt, długie weekendy 2027 i plan urlopu:** [kamilsiedlikowski.pl/sprawdz/dni-wolne-2027](https://kamilsiedlikowski.pl/sprawdz/dni-wolne-2027/)

## Pliki

| Rok | Kalendarz | JSON |
|---|---|---|
| 2025 | [dni-wolne-2025.ics](ics/dni-wolne-2025.ics) | [dni-wolne-2025.json](json/dni-wolne-2025.json) |
| 2026 | [dni-wolne-2026.ics](ics/dni-wolne-2026.ics) | [dni-wolne-2026.json](json/dni-wolne-2026.json) |
| 2027 | [dni-wolne-2027.ics](ics/dni-wolne-2027.ics) | [dni-wolne-2027.json](json/dni-wolne-2027.json) |
| 2028 | [dni-wolne-2028.ics](ics/dni-wolne-2028.ics) | [dni-wolne-2028.json](json/dni-wolne-2028.json) |
| 2029 | [dni-wolne-2029.ics](ics/dni-wolne-2029.ics) | [dni-wolne-2029.json](json/dni-wolne-2029.json) |
| 2030 | [dni-wolne-2030.ics](ics/dni-wolne-2030.ics) | [dni-wolne-2030.json](json/dni-wolne-2030.json) |
| 2025–2030 | [dni-wolne-pl-wszystkie.ics](ics/dni-wolne-pl-wszystkie.ics) | – |

## Biblioteka JavaScript (npm)

```bash
npm install github:kamilsiedlikowski/dni-wolne-pl
```

```js
import { isHoliday, isWorkingDay, workingDays, addWorkingDays, holidays } from 'dni-wolne-pl';

isHoliday('2026-12-24');                 // true (Wigilia, od 2025 r.)
isWorkingDay('2027-01-06');              // false (Trzech Króli)
workingDays('2027-01-01', '2027-01-31'); // 19
addWorkingDays('2026-12-23', 1);         // '2026-12-28'
holidays(2027);                          // [{ date: '2027-01-01', name: 'Nowy Rok', weekday: 'piątek' }, ...]
```

Biblioteka liczy daty ruchome sama, więc działa dla każdego roku, nie tylko 2025–2030. Nie uwzględnia dni wolnych ustalanych przez pracodawcę ani dnia oddawanego za święto w sobotę. Wersja dla Pythona (folder `python/`):

```bash
pip install "git+https://github.com/kamilsiedlikowski/dni-wolne-pl#subdirectory=python"
```

## Jak dodać kalendarz do telefonu

- **Google Calendar (komputer):** Ustawienia → Importuj i eksportuj → wybierz pobrany plik `.ics`. Kalendarz możesz też zasubskrybować: „Dodaj kalendarz” → „Z adresu URL” i wklej adres pliku w wersji *raw*.
- **iPhone / Apple Calendar:** otwórz plik `.ics` na telefonie i stuknij „Dodaj wszystko”.
- **Outlook:** Plik → Otwórz i eksportuj → Importuj/eksportuj → „Importuj plik iCalendar (.ics)”.

## Które dni są wolne

Według ustawy z 18 stycznia 1951 r. o dniach wolnych od pracy:
- Nowy Rok (1 stycznia),
- Trzech Króli (6 stycznia),
- Wielkanoc i Poniedziałek Wielkanocny,
- 1 i 3 maja,
- Zielone Świątki,
- Boże Ciało,
- 15 sierpnia,
- 1 i 11 listopada,
- **Wigilia (24 grudnia, od 2025 r.)**,
- 25 i 26 grudnia.

Daty ruchome generator liczy algorytmem Meeusa/Jonesa/Butchera (gregoriańska data Wielkanocy).

Pliki zawierają tylko święta ustawowe. Nie uwzględniają niedziel, dni wolnych za święto przypadające w sobotę ani grafików pracy. Termin oddania dnia wolnego wyznacza pracodawca.

## Samodzielne generowanie

```bash
node generate.mjs   # tworzy ics/ i json/
npm test            # testy dat (Node 18+, bez zależności)
```

## Licencja

MIT. Dane o świętach pochodzą z ustawy i nie podlegają prawu autorskiemu. Autor: [Kamil Siedlikowski, SYGNAŁ](https://kamilsiedlikowski.pl/).

---

**EN:** Polish public holidays 2025–2030 as ICS calendars and JSON (including Christmas Eve, a public holiday since 2025). Generator with tests, MIT licence. More: [kamilsiedlikowski.pl](https://kamilsiedlikowski.pl/sprawdz/dni-wolne-2027/).
