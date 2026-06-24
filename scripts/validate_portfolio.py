"""Dependency-free quality gate for the public portfolio."""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
REQUIRED_FILES = (
    "index.html",
    "themes.html",
    "assets/css/base.css",
    "assets/css/themes.css",
    "assets/js/content.js",
    "assets/js/render.js",
    "assets/js/app.js",
    "README.md",
    "SECURITY.md",
    "LICENSE",
)
FORBIDDEN_TEXT = (
    "localhost",
    "127.0.0.1",
    "file://",
    "BEGIN PRIVATE KEY",
    "DATABASE_URL=",
    "BOT_TOKEN=",
    "API_KEY=",
)
SECRET_PATTERNS = (
    re.compile(r"AKIA[0-9A-Z]{16}"),
    re.compile(r"gh[pousr]_[A-Za-z0-9]{20,}"),
    re.compile(r"sk-[A-Za-z0-9_-]{24,}"),
)


class AssetParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.references: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag in {"a", "link"} and values.get("href"):
            self.references.append(values["href"] or "")
        if tag in {"img", "script"} and values.get("src"):
            self.references.append(values["src"] or "")


def main() -> int:
    errors: list[str] = []

    for name in REQUIRED_FILES:
        if not (ROOT / name).is_file():
            errors.append(f"missing required file: {name}")

    public_files = [
        path
        for path in ROOT.rglob("*")
        if path.is_file()
        and ".git" not in path.parts
        and ".github" not in path.parts
        and "scripts" not in path.parts
        and path.suffix.lower() in {".html", ".css", ".js", ".md", ".xml", ".txt"}
    ]

    for path in public_files:
        text = path.read_text(encoding="utf-8")
        relative = path.relative_to(ROOT)
        for forbidden in FORBIDDEN_TEXT:
            if forbidden.lower() in text.lower():
                errors.append(f"{relative}: forbidden public text: {forbidden}")
        for pattern in SECRET_PATTERNS:
            if pattern.search(text):
                errors.append(f"{relative}: possible credential pattern: {pattern.pattern}")

    parser = AssetParser()
    parser.feed((ROOT / "index.html").read_text(encoding="utf-8"))
    for reference in parser.references:
        parsed = urlparse(reference)
        if parsed.scheme or reference.startswith(("#", "mailto:", "tel:")):
            continue
        local_path = (ROOT / parsed.path).resolve()
        if not local_path.is_relative_to(ROOT) or not local_path.exists():
            errors.append(f"broken local reference: {reference}")

    if errors:
        print("Portfolio validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Portfolio validation passed: {len(public_files)} text files, {len(parser.references)} references checked.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
