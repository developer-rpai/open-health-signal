from pathlib import Path

from inflammon.ingest.openfda_events import _quarters


def test_trend_coverage_and_incomplete_extract():
    periods = _quarters("2026-10-28")
    assert len(periods) == 24
    assert periods[0]["start"] == "20210101"
    assert [p["quarter"] for p in periods if p["year"] == 2025 and not p["partial"]] == [1, 2, 3, 4]
    assert periods[-1]["partial"] and not periods[-2]["partial"]
    assert not _quarters("2025-12-31")[-1]["partial"]
    assert not _quarters(None)


def test_weekly_publication():
    workflow = Path(".github/workflows/weekly-refresh.yml").read_text(encoding="utf8")
    assert 'timezone: "America/Los_Angeles"' in workflow
    assert "python -m pytest" in workflow
    assert "https://openhealthsignals.org" in workflow
    assert "data/state/seen_signal_keys.json" in workflow
