"""Chaque script de python/lecons tourne et trouve ce que trouve le moteur TypeScript.

`fixtures/lecons.json` est écrit par `npm run fixtures` : les images du fil rouge, et pour chaque leçon ce
que le moteur calcule. Le script de la leçon range le même résultat dans sa variable `results`.
"""

import json
import runpy
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
FIXTURES = json.loads((ROOT / "fixtures" / "lecons.json").read_text(encoding="utf-8"))
TOLERANCE = 1e-9


def plain(value):
    """Un résultat Python tel que JSON l'écrirait : listes, nombres, textes."""
    if isinstance(value, np.ndarray):
        return value.tolist()
    if isinstance(value, np.generic):
        return value.item()
    if isinstance(value, dict):
        return {str(k): plain(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [plain(v) for v in value]
    return value


def assert_same(found, expected, where="results"):
    if isinstance(expected, dict):
        assert isinstance(found, dict) and found.keys() == expected.keys(), where
        for key in expected:
            assert_same(found[key], expected[key], f"{where}.{key}")
    elif isinstance(expected, list):
        assert isinstance(found, list) and len(found) == len(expected), where
        for k, (a, b) in enumerate(zip(found, expected)):
            assert_same(a, b, f"{where}[{k}]")
    elif isinstance(expected, (int, float)) and not isinstance(expected, bool):
        assert found == pytest.approx(expected, abs=TOLERANCE), where
    else:
        assert found == expected, where


def test_chaque_script_a_sa_lecon():
    scripts = {f"python/lecons/{p.name}" for p in (ROOT / "python" / "lecons").glob("*.py")}
    assert scripts == {lesson["file"] for lesson in FIXTURES["lessons"].values()}


@pytest.mark.parametrize("lesson", FIXTURES["lessons"])
def test_le_script_trouve_ce_que_trouve_le_moteur(lesson, tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    expected = FIXTURES["lessons"][lesson]
    namespace = runpy.run_path(str(ROOT / expected["file"]))
    assert_same(plain(namespace["results"]), expected["results"])
    for name, image in FIXTURES["images"].items():
        if name in namespace:
            assert_same(plain(namespace[name]), image, name)
