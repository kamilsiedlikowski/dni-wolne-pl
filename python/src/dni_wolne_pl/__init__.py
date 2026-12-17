"""Polskie dni ustawowo wolne od pracy (z Wigilią od 2025 r.). Bez zależności.

Opis świąt i długie weekendy: https://kamilsiedlikowski.pl/kalendarz/
"""
from __future__ import annotations

from datetime import date, timedelta
from functools import lru_cache

__all__ = ["easter", "holidays", "holiday_name", "is_holiday", "is_working_day", "working_days", "add_working_days"]
__version__ = "1.1.0"


def easter(year: int) -> date:
    """Data Wielkanocy (algorytm Meeusa/Jonesa/Butchera, kalendarz gregoriański)."""
    a, b, c = year % 19, year // 100, year % 100
    d, e = b // 4, b % 4
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    month = (h + l - 7 * m + 114) // 31
    day = (h + l - 7 * m + 114) % 31 + 1
    return date(year, month, day)


@lru_cache(maxsize=64)
def _year(year: int) -> dict:
    e = easter(year)
    lst = [
        (date(year, 1, 1), "Nowy Rok"), (date(year, 1, 6), "Święto Trzech Króli"),
        (e, "Wielkanoc"), (e + timedelta(1), "Poniedziałek Wielkanocny"),
        (date(year, 5, 1), "Święto Państwowe (1 Maja)"), (date(year, 5, 3), "Święto Narodowe Trzeciego Maja"),
        (e + timedelta(49), "Zielone Świątki (Zesłanie Ducha Świętego)"), (e + timedelta(60), "Boże Ciało"),
        (date(year, 8, 15), "Wniebowzięcie Najświętszej Maryi Panny"), (date(year, 11, 1), "Wszystkich Świętych"),
        (date(year, 11, 11), "Narodowe Święto Niepodległości"),
    ]
    if year >= 2025:
        lst.append((date(year, 12, 24), "Wigilia Bożego Narodzenia"))
    lst += [(date(year, 12, 25), "Boże Narodzenie (pierwszy dzień)"), (date(year, 12, 26), "Boże Narodzenie (drugi dzień)")]
    return dict(lst)


def _d(x) -> date:
    return date.fromisoformat(x[:10]) if isinstance(x, str) else (x.date() if hasattr(x, "date") and callable(x.date) else x)


def holidays(year: int) -> list[tuple[date, str]]:
    """Lista (data, nazwa) dni ustawowo wolnych w danym roku, rosnąco."""
    return sorted(_year(year).items())


def holiday_name(day) -> str | None:
    """Nazwa święta albo None. Przyjmuje date, datetime albo 'RRRR-MM-DD'."""
    d = _d(day)
    return _year(d.year).get(d)


def is_holiday(day) -> bool:
    return holiday_name(day) is not None


def is_working_day(day) -> bool:
    """Poniedziałek–piątek, który nie jest świętem."""
    d = _d(day)
    return d.weekday() < 5 and not is_holiday(d)


def working_days(start, end) -> int:
    """Liczba dni roboczych w przedziale [start, end] włącznie."""
    s, e = _d(start), _d(end)
    return sum(1 for n in range((e - s).days + 1) if is_working_day(s + timedelta(n)))


def add_working_days(day, n: int) -> date:
    """Dzień przesunięty o n dni roboczych (n może być ujemne)."""
    d, step, left = _d(day), (-1 if n < 0 else 1), abs(n)
    while left:
        d += timedelta(step)
        if is_working_day(d):
            left -= 1
    return d
