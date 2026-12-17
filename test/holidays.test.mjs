import { test } from 'node:test';
import assert from 'node:assert/strict';
import { easter, holidays, ics } from '../generate.mjs';
const iso = d => d.toISOString().slice(0, 10);
test('Wielkanoc – znane daty', () => {
  assert.equal(iso(easter(2025)), '2025-04-20');
  assert.equal(iso(easter(2026)), '2026-04-05');
  assert.equal(iso(easter(2027)), '2027-03-28');
  assert.equal(iso(easter(2028)), '2028-04-16');
});
test('2027: 14 dni, Boże Ciało 27 maja, Zielone Świątki 16 maja, Wigilia', () => {
  const h = holidays(2027), d = h.map(x => x.date);
  assert.equal(h.length, 14);
  assert.ok(d.includes('2027-05-27') && d.includes('2027-05-16') && d.includes('2027-12-24'));
});
test('Wigilia dopiero od 2025', () => {
  assert.equal(holidays(2024).length, 13);
  assert.equal(holidays(2025).length, 14);
});
test('ICS – całodniowe wydarzenia i CRLF', () => {
  const s = ics(2027);
  assert.match(s, /DTSTART;VALUE=DATE:20270106\r\nDTEND;VALUE=DATE:20270107/);
  assert.equal((s.match(/BEGIN:VEVENT/g) || []).length, 14);
  assert.ok(!/[^\r]\n/.test(s));
});

test('ICS – linie najwyżej 75 oktetów', () => {
  for (const l of ics(2027).split('\r\n')) assert.ok(Buffer.byteLength(l) <= 75, l);
});
