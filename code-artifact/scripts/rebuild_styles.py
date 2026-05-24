#!/usr/bin/env python3
"""合并 Tailwind 指令与自定义样式到 src/styles.css。"""

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CUSTOM = ROOT / "src" / "css" / "styles.css"
OUT = ROOT / "src" / "styles.css"

PREAMBLE = """@tailwind base;
@tailwind components;
@tailwind utilities;

"""

def main() -> None:
    custom = CUSTOM.read_text(encoding="utf-8")
    OUT.write_text(PREAMBLE + custom, encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
