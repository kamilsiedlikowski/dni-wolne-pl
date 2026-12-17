import test from 'node:test'; import assert from 'node:assert/strict';
import { isHoliday, holidayName, isWorkingDay, workingDays, addWorkingDays } from '../index.mjs';
test('święta', () => {
  assert.equal(holidayName('2027-03-29'), 'Poniedziałek Wielkanocny');
  assert.equal(isHoliday('2026-12-24'), true);
  assert.equal(isHoliday('2024-12-24'), false);
  assert.equal(isHoliday(new Date(2027, 4, 27)), true); // Boże Ciało 2027
});
test('dni robocze', () => {
  assert.equal(isWorkingDay('2027-01-05'), true);
  assert.equal(isWorkingDay('2027-01-06'), false);
  assert.equal(workingDays('2027-01-01', '2027-01-31'), 19);
  assert.equal(addWorkingDays('2026-12-23', 1), '2026-12-28');
  assert.equal(addWorkingDays('2026-12-28', -1), '2026-12-23');
});
