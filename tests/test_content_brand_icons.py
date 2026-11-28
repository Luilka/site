import json
import re
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "src" / "content"
ICONS = json.loads((CONTENT / "brand-icons.json").read_text(encoding="utf-8"))
SLUGS = json.loads((CONTENT / "details.json").read_text(encoding="utf-8"))


def test_every_work_and_product_has_one_icon_and_nothing_else_does() -> None:
    assert sorted(ICONS) == ["products", "work"]
    for kind in ("work", "products"):
        assert sorted(ICONS[kind]) == sorted(SLUGS[kind])


def test_each_icon_is_a_kebab_case_name() -> None:
    for kind in ICONS.values():
        assert all(re.fullmatch(r"[a-z]+(-[a-z]+)*", name) for name in kind.values())


def test_the_three_products_do_not_share_an_icon() -> None:
    assert len(set(ICONS["products"].values())) == 3
