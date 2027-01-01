"""Cuts the people doing exercises out of the generated sheets in pencil/sources/people, and adds them to components/drawn.ts.
   python3 people.py            only the list (npm run pencil does this)
   python3 people.py --cut      all sheets again, a minute or so      --cut felt-07.webp,pencil-07.webp   these sheets
Every exercise is on two sheets, drawn once in felt marker (.felt, .felt-move, .line) and once in pen and colored pencil (the plain name and .move). people.json says what is on each sheet (the form is that of from_image.py) and the search words. Needs pillow, numpy, scipy."""
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
R = Path(__file__).resolve().parents[1]; P = json.loads((R / "sources/people/people.json").read_text())
only = sys.argv[sys.argv.index("--cut") + 1:][:1] if "--cut" in sys.argv else None
def cut(s):
    args = [f"--{k}={s[k]}" for k in ("pairs", "names", "keep", "open", "grid", "only") if k in s]
    r = subprocess.run([sys.executable, R / "tools/from_image.py", R / "sources/people" / s["file"], "--out", R / "drawn", "--bold", "2", *args], capture_output=True, text=True)
    print(s["file"], (r.stdout if not r.returncode else r.stderr).strip().split("\n")[-1]); return r.returncode
if only is not None:
    with ThreadPoolExecutor(4) as t: bad = sum(map(bool, t.map(cut, [s for s in P["sheets"] if not only or s["file"] in only[0].split(",")])))
    if bad: sys.exit(1)
two = {n.split(":")[0] for s in P["sheets"] for n in s.get("pairs", "").split(",")}
f = R / "components/drawn.ts"; lines = [l for l in f.read_text().rstrip().split("\n")[:-1] if l.split('"')[1:2] != [] and l.split('"')[1] not in P["words"] or not l.startswith("  ")]
f.write_text("\n".join(lines + [f'  {json.dumps(n)}: {{ {"m: 1, " if n in two else ""}t: {json.dumps(w)} }},' for n, w in P["words"].items()]) + "\n}\n"); print(len(P["words"]), "exercises in the list")
