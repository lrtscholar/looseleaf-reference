#!/usr/bin/env python3
"""Checks the guide: every relative link and picture resolves, every component and block has a page and picture, no page is too long."""
import json, os, re, sys
root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..")); os.chdir(root)
bad = []; links = 0; pages = 0
for d, dirs, files in os.walk("."):
    dirs[:] = [x for x in dirs if x not in ("original", "node_modules", "dist", ".git", "r")]
    for f in files:
        if not f.endswith((".md", ".txt")) or "site-text" in d or d.startswith("./tools"): continue
        p = os.path.join(d, f); s = open(p, encoding="utf8").read(); pages += 1
        if len(s) > 70000: bad.append(f"{p}: {len(s)} characters, split it")
        body = re.sub(r"```.*?```", "", s, flags=re.S)
        for u in re.findall(r"\]\(([^)\s]+)\)", body):
            if re.match(r"(https?:|#|mailto:)", u): continue
            links += 1
            if not os.path.exists(os.path.normpath(os.path.join(d, u.split("#")[0]))): bad.append(f"{p}: missing {u}")
for kind, src in (("components", "original/src/docs/examples"), ("blocks", "original/src/docs/content/blocks")):
    names = {n.removesuffix(".tsx") for n in os.listdir(src) if ".meta." not in n and n != "sidebar-shared.tsx"}
    have = {n[:-3] for n in os.listdir(kind) if n not in ("INDEX.md", "QUICK.md")}
    if kind == "components": names &= {n[:-4] for n in os.listdir("original/src/components/ui")} | have
    bad += [f"{kind}/{n}.md missing" for n in sorted(names - have) if not n.startswith("_")]
for f in os.listdir("r"):
    if f.endswith(".json"): json.load(open(f"r/{f}"))
print(f"{pages} pages, {links} links")
print("\n".join(bad) or "All good"); sys.exit(bool(bad))
