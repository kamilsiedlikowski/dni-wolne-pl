export interface Holiday { date: string; name: string; weekday: string }
export type DateLike = string | Date;
export function easter(year: number): Date;
export function holidays(year: number): Holiday[];
export function holidayName(date: DateLike): string | null;
export function isHoliday(date: DateLike): boolean;
export function isWorkingDay(date: DateLike): boolean;
export function workingDays(from: DateLike, to: DateLike): number;
export function addWorkingDays(date: DateLike, n: number): string;
