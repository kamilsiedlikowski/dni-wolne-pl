#!/usr/bin/env node
// Polskie dni ustawowo wolne od pracy (ustawa z 18 stycznia 1951 r. o dniach wolnych od pracy,
// tekst jedn. ze zmianą wprowadzającą Wigilię 24 grudnia od 2025 r.). Bez zależności.
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export function easter(y) { // algorytm Meeusa/Jonesa/Butchera (kalendarz gregoriański)
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
    f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(y, month - 1, day));
}
const add = (d, n) => new Date(d.getTime() + n * 86400000);
const iso = d => d.toISOString().slice(0, 10);

export function holidays(y) {
  const e = easter(y), D = (m, d) => new Date(Date.UTC(y, m - 1, d));
  const list = [
    [D(1, 1), 'Nowy Rok'], [D(1, 6), 'Święto Trzech Króli'],
    [e, 'Wielkanoc'], [add(e, 1), 'Poniedziałek Wielkanocny'],
    [D(5, 1), 'Święto Państwowe (1 Maja)'], [D(5, 3), 'Święto Narodowe Trzeciego Maja'],
    [add(e, 49), 'Zielone Świątki (Zesłanie Ducha Świętego)'], [add(e, 60), 'Boże Ciało'],
    [D(8, 15), 'Wniebowzięcie Najświętszej Maryi Panny'], [D(11, 1), 'Wszystkich Świętych'],
    [D(11, 11), 'Narodowe Święto Niepodległości'],
    ...(y >= 2025 ? [[D(12, 24), 'Wigilia Bożego Narodzenia']] : []),
    [D(12, 25), 'Boże Narodzenie (pierwszy dzień)'], [D(12, 26), 'Boże Narodzenie (drugi dzień)'],
  ];
  return list.map(([d, name]) => ({ date: iso(d), name, weekday: ['niedziela','poniedziałek','wtorek','środa','czwartek','piątek','sobota'][d.getUTCDay()] }));
}

// RFC 5545: linie zawijane po 75 oktetach (UTF-8), kontynuacja od spacji
export function fold(line) {
  const out = []; let cur = '', bytes = 0;
  for (const ch of line) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += b;
  }
  out.push(cur);
  return out.join('\r\n ');
}
const pageFor = y => y === 2027 ? 'https://kamilsiedlikowski.pl/sprawdz/dni-wolne-2027/' : 'https://kamilsiedlikowski.pl/kalendarz/';
const esc = s => s.replace(/[\;,]/g, m => '\\' + m);
export function ics(y) {
  const stamp = '20261217T000000Z';
  const ev = holidays(y).map(h => {
    const d = h.date.replace(/-/g, ''), n = iso(add(new Date(h.date + 'T00:00:00Z'), 1)).replace(/-/g, '');
    return ['BEGIN:VEVENT', `UID:${d}-dni-wolne-pl@kamilsiedlikowski.pl`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${n}`,
      `SUMMARY:${esc(h.name)}`, 'TRANSP:TRANSPARENT', `DESCRIPTION:${esc('Dzień ustawowo wolny od pracy w Polsce. Kalendarz i długie weekendy: ' + pageFor(y))}`, 'END:VEVENT'].map(fold).join('\r\n');
  });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SYGNAL//dni-wolne-pl//PL', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `X-WR-CALNAME:Dni wolne od pracy ${y} (Polska)`, 'X-WR-TIMEZONE:Europe/Warsaw', ...ev, 'END:VCALENDAR', ''].join('\r\n');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  mkdirSync('ics', { recursive: true }); mkdirSync('json', { recursive: true });
  const years = [2025, 2026, 2027, 2028, 2029, 2030];
  for (const y of years) {
    writeFileSync(`ics/dni-wolne-${y}.ics`, ics(y));
    writeFileSync(`json/dni-wolne-${y}.json`, JSON.stringify(holidays(y), null, 2) + '\n');
  }
  writeFileSync('ics/dni-wolne-pl-wszystkie.ics', ics(years[0]).replace(/END:VCALENDAR\r\n$/, '') +
    years.slice(1).map(y => ics(y).split('METHOD:PUBLISH\r\n')[1].replace(/^X-WR-CALNAME:[^\r]*\r\nX-WR-TIMEZONE:[^\r]*\r\n/, '').replace(/END:VCALENDAR\r\n$/, '')).join('') + 'END:VCALENDAR\r\n');
  console.log('OK', years.join(', '));
}
