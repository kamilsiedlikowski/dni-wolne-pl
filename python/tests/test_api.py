from datetime import date
from dni_wolne_pl import easter, holiday_name, is_holiday, is_working_day, working_days, add_working_days, holidays

def test_all():
    assert easter(2027) == date(2027, 3, 28)
    assert holiday_name("2027-03-29") == "Poniedziałek Wielkanocny"
    assert is_holiday(date(2026, 12, 24)) and not is_holiday("2024-12-24")
    assert is_holiday(date(2027, 5, 27))
    assert working_days("2027-01-01", "2027-01-31") == 19
    assert add_working_days("2026-12-23", 1) == date(2026, 12, 28)
    assert add_working_days("2026-12-28", -1) == date(2026, 12, 23)
    assert len(holidays(2026)) == 14 and len(holidays(2024)) == 13
