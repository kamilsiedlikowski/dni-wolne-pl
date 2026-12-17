# dni-wolne-pl (Python)

Polskie dni ustawowo wolne od pracy według ustawy z 18 stycznia 1951 r., z Wigilią (24 grudnia) od 2025 r. Biblioteka nie ma zależności i liczy daty ruchome sama, więc działa dla każdego roku.

Kalendarz świąt, długie weekendy i plan urlopu znajdziesz na stronie [kamilsiedlikowski.pl/kalendarz](https://kamilsiedlikowski.pl/kalendarz/).

```bash
pip install "git+https://github.com/kamilsiedlikowski/dni-wolne-pl#subdirectory=python"
```

```python
from dni_wolne_pl import is_holiday, is_working_day, working_days, add_working_days, holidays

is_holiday("2026-12-24")                     # True (Wigilia, od 2025 r.)
is_working_day("2027-01-06")                 # False (Trzech Króli)
working_days("2027-01-01", "2027-01-31")     # 19
add_working_days("2026-12-23", 1)            # date(2026, 12, 28)
holidays(2027)                               # [(date(2027, 1, 1), 'Nowy Rok'), ...]
```

Biblioteka nie uwzględnia dni wolnych ustalanych przez pracodawcę ani zasady oddawania dnia za święto w sobotę (art. 130 § 2 Kodeksu pracy). To trzeba policzyć osobno.

Wersja JavaScript oraz pliki ICS i JSON są w głównym folderze repozytorium [dni-wolne-pl](https://github.com/kamilsiedlikowski/dni-wolne-pl).

Autor: [SYGNAŁ – Kamil Siedlikowski](https://kamilsiedlikowski.pl/). Licencja MIT.
