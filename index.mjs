// dni-wolne-pl – polskie dni ustawowo wolne od pracy (z Wigilią od 2025 r.). Bez zależności.
// Opis świąt i długie weekendy: https://kamilsiedlikowski.pl/kalendarz/
import { easter, holidays } from './generate.mjs';
export { easter, holidays };

const toIso = d => (typeof d === 'string' ? d.slice(0, 10) : new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10));
const cache = new Map();
const setFor = y => { if (!cache.has(y)) cache.set(y, new Map(holidays(y).map(h => [h.date, h.name]))); return cache.get(y); };

/** Nazwa święta albo null. Przyjmuje 'RRRR-MM-DD' albo Date (data lokalna). */
export function holidayName(date) { const s = toIso(date); return setFor(+s.slice(0, 4)).get(s) ?? null; }
/** true, gdy dzień jest ustawowo wolny od pracy (święto). */
export function isHoliday(date) { return holidayName(date) !== null; }
/** true dla poniedziałku–piątku, który nie jest świętem. */
export function isWorkingDay(date) {
  const s = toIso(date), wd = new Date(s + 'T00:00:00Z').getUTCDay();
  return wd !== 0 && wd !== 6 && !isHoliday(s);
}
/** Liczba dni roboczych w przedziale [od, do] włącznie. */
export function workingDays(from, to) {
  let d = new Date(toIso(from) + 'T00:00:00Z'); const end = new Date(toIso(to) + 'T00:00:00Z'); let n = 0;
  for (; d <= end; d = new Date(d.getTime() + 86400000)) if (isWorkingDay(d.toISOString().slice(0, 10))) n++;
  return n;
}
/** Dzień roboczy przesunięty o n dni roboczych (n może być ujemne). */
export function addWorkingDays(date, n) {
  let d = new Date(toIso(date) + 'T00:00:00Z'); const step = n < 0 ? -1 : 1; let left = Math.abs(n);
  while (left > 0) { d = new Date(d.getTime() + step * 86400000); if (isWorkingDay(d.toISOString().slice(0, 10))) left--; }
  return d.toISOString().slice(0, 10);
}
