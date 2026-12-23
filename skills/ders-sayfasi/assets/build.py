#!/usr/bin/env python3
"""src/{sections,css,js} + template.html -> tek, offline HTML. Kullanım: python3 build.py"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"


def parts(folder, pattern, first=None):
    """Alfabetik dosya listesi; 'first' adlı ortak dosya en başa alınır."""
    return sorted((SRC / folder).glob(pattern), key=lambda p: (p.name != first, p.name))


def read(paths):
    return "\n".join(f"/* {p.name} */\n{p.read_text(encoding='utf-8').rstrip()}" for p in paths)


def main():
    meta_file = ROOT / "meta.json"
    meta = json.loads(meta_file.read_text(encoding="utf-8")) if meta_file.exists() else {}
    sections = [p.read_text(encoding="utf-8").rstrip() for p in parts("sections", "*.html")]
    if not sections:
        sys.exit("HATA: src/sections/ içinde bölüm yok")
    body = "\n\n".join(sections)

    nav, ids = [], set()
    for tag in re.findall(r"<section\b[^>]*>", body):
        if not re.search(r'class="[^"]*\bbolum\b', tag):
            continue
        sid = re.search(r'\sid="([^"]+)"', tag)
        title = re.search(r'\sdata-title="([^"]+)"', tag)
        if not sid or not title:
            sys.exit(f"HATA: section.bolum id ve data-title ister: {tag}")
        if sid[1] in ids:
            sys.exit(f"HATA: tekrar eden bölüm id: {sid[1]}")
        ids.add(sid[1])
        nav.append(f'<a href="#{sid[1]}">{title[1]}</a>')
    if not nav:
        sys.exit('HATA: hiç <section class="bolum"> bulunamadı')
    if re.search(r'type=["\']?checkbox', body):
        sys.exit("HATA: checkbox yok (bkz. CONTRACT.md)")

    css = read(parts("css", "*.css", first="base.css"))
    js = read(parts("js", "*.js", first="app.js"))
    if re.search(r'<(script|img|iframe)\b[^>]*\ssrc=["\']https?:|<link\b[^>]*href=["\']https?:', body) or re.search(r'@import|url\(["\']?https?:', css):
        sys.exit("HATA: dış kaynak var; sayfa offline çalışmalı")

    values = {
        "TITLE": html.escape(meta.get("title", "Ders")),
        "SUBTITLE": html.escape(meta.get("subtitle", "Çalışma Rehberi")),
        "DESCRIPTION": html.escape(meta.get("description", "Etkileşimli ders çalışma sayfası.")),
        "CSS": css,
        "NAV": "\n".join(nav),
        "SECTIONS": body,
        "JS": js,
    }
    template = (ROOT / "template.html").read_text(encoding="utf-8")
    # Tek geçiş: eklenen içerikteki {{...}} metinleri yeniden değiştirilmez.
    page = re.sub(r"\{\{(%s)\}\}" % "|".join(values), lambda m: values[m[1]], template)

    out = (ROOT / meta.get("output", "../Ders.html")).resolve()
    out.write_text(page, encoding="utf-8")
    print(f"{out} ({len(page.encode()) // 1024} KB, {len(nav)} bölüm)")


if __name__ == "__main__":
    main()
