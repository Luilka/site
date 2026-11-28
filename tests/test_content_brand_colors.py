import json
import re
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "src" / "content"
COLORS = json.loads((CONTENT / "brand-colors.json").read_text(encoding="utf-8"))
SLUGS = json.loads((CONTENT / "details.json").read_text(encoding="utf-8"))


def test_only_works_and_products_have_a_brand_color() -> None:
    assert sorted(COLORS) == ["products", "work"]


def test_every_work_and_product_has_one_brand_color() -> None:
    for kind in ("work", "products"):
        assert sorted(COLORS[kind]) == sorted(SLUGS[kind])


def test_each_brand_color_is_a_six_digit_hex() -> None:
    for kind in COLORS.values():
        assert all(re.fullmatch(r"#[0-9A-Fa-f]{6}", color) for color in kind.values())


def test_yano_keeps_the_violet_of_its_own_site() -> None:
    assert COLORS["work"]["yano"] == "#7853FF"
