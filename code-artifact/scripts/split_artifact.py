#!/usr/bin/env python3
"""从 monolithic code_artifact.html 拆分为可维护的多文件结构。"""

from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "code-artifact" / "source" / "code_artifact.html"
OUT = ROOT / "code-artifact"

HTML_PARTIALS = [
    ("src/partials/header.html", 205, 264),
    ("src/partials/nav-tabs.html", 266, 284),
    ("src/partials/achievements-subnav.html", 286, 296),
    ("src/partials/notification.html", 298, 307),
    ("src/partials/overview.html", 312, 734),
    ("src/partials/achievements.html", 740, 1457),
    ("src/partials/projects.html", 1464, 1609),
    ("src/partials/activities.html", 1617, 1809),
    ("src/partials/activities-modal.html", 1811, 1841),
    ("src/partials/devices.html", 1846, 1948),
    ("src/partials/footer.html", 1951, 2002),
    ("src/partials/alert-modal.html", 2005, 2020),
]

JS_MODULES = [
    ("src/js/config.js", 2024, 2026),
    ("src/js/state.js", 2028, 2029),
    ("src/js/data.js", 2031, 2069),
    ("src/js/device-twin.js", 2071, 2201),
    ("src/js/navigation.js", 2203, 2517),
    ("src/js/charts-overview.js", 2518, 2589),
    ("src/js/charts-achievements.js", 2590, 2808),
    ("src/js/map.js", 2809, 2883),
    ("src/js/achievements.js", 2884, 3181),
    ("src/js/data-extended.js", 3182, 3252),
    ("src/js/projects-dynamics.js", 3253, 3528),
    ("src/js/activities.js", 3529, 3903),
    ("src/js/devices.js", 3904, 4198),
    ("src/js/api.js", 4199, 4254),
    ("src/js/utils.js", 4264, 4308),
    ("src/js/ai-chat.js", 4309, 4490),
]


def read_lines(path: Path) -> list[str]:
    return path.read_text(encoding="utf-8").splitlines(keepends=True)


def slice_lines(lines: list[str], start: int, end: int) -> str:
    return "".join(lines[start - 1 : end])


def write_file(rel_path: str, content: str) -> None:
    path = OUT / rel_path
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content.rstrip() + "\n", encoding="utf-8")
    print(f"  wrote {rel_path}")


def extract_css(lines: list[str]) -> None:
    write_file("src/css/styles.css", slice_lines(lines, 38, 200))


def extract_partials(lines: list[str]) -> None:
    for rel_path, start, end in HTML_PARTIALS:
        write_file(rel_path, slice_lines(lines, start, end))


def extract_js(lines: list[str]) -> None:
    for rel_path, start, end in JS_MODULES:
        content = slice_lines(lines, start, end)
        stripped = "\n".join(
            line[4:] if line.startswith("    ") else line.rstrip("\n")
            for line in content.splitlines()
        )
        write_file(rel_path, stripped)


def main() -> None:
    if not SOURCE.exists():
        raise SystemExit(f"Source not found: {SOURCE}")

    lines = read_lines(SOURCE)
    print(f"Splitting {SOURCE} ({len(lines)} lines) -> {OUT}/")

    extract_css(lines)
    extract_partials(lines)
    extract_js(lines)

    subprocess.run(
        [sys.executable, str(Path(__file__).resolve().parent / "rebuild_styles.py")],
        check=True,
    )

    print("Done.")


if __name__ == "__main__":
    main()
