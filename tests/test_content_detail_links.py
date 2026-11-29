import json
import re
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "src" / "content"
LINKS = json.loads((CONTENT / "detail-links.json").read_text(encoding="utf-8"))
SLUGS = json.loads((CONTENT / "details.json").read_text(encoding="utf-8"))


def test_only_works_and_products_have_links_and_dates() -> None:
    assert sorted(LINKS) == ["products", "work"]


def test_every_entry_belongs_to_a_known_slug() -> None:
    for kind in ("work", "products"):
        assert set(LINKS[kind]) <= set(SLUGS[kind])


def test_an_entry_only_holds_a_url_and_a_date() -> None:
    for kind in LINKS.values():
        assert all(set(entry) <= {"url", "date"} for entry in kind.values())


def test_each_url_is_a_secure_address_without_spaces() -> None:
    urls = [entry["url"] for kind in LINKS.values() for entry in kind.values() if "url" in entry]
    assert all(re.fullmatch(r"https://[^\s/]+\.[^\s/]+(/\S*)?", url) for url in urls)


def test_each_date_is_a_year_or_a_month() -> None:
    dates = [entry["date"] for kind in LINKS.values() for entry in kind.values() if "date" in entry]
    assert all(re.fullmatch(r"\d{4}(-(0[1-9]|1[0-2]))?", date) for date in dates)
