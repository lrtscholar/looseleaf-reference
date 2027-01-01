# From components/exercises.ts: the boards of exercises (both positions) in screens/pencil, and the tables in EXERCISES.md. Needs pillow. Part of npm run pencil.
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
R = Path(__file__).resolve().parents[2]; P = R / 'pencil'
src = (P / 'components/exercises.ts').read_text()
words = lambda k: dict(re.findall(r'(\w+): "([^"]+)"', re.search(rf'export const {k}[^=]*= \{{(.*?)\}}', src).group(1)))
MOVE, KIT = words('MOVEMENTS'), words('EQUIPMENT')
get = lambda l, k: (re.search(rf'\b{k}: "([^"]*)"', l) or [0, ''])[1]
E = [dict(name=get(l, 'name'), label=get(l, 'label'), group=get(l, 'group'), movement=get(l, 'movement'), kit=get(l, 'equipment'), m=re.findall(r'"([^"]+)"', re.search(r'muscles: \[(.*?)\]', l)[1])) for l in src.split('\n') if l.startswith('  { name:')]
for e in E: assert (P / f"drawn/{e['name']}.webp").exists(), 'no drawing: ' + e['name']

f, big = ImageFont.load_default(13), ImageFont.load_default(20); BG, INK = '#f8f5ee', '#4b4742'; S = 104; W, H = 2 * S + 14, S + 26
def cell(im, d, e, x, y):
    for j, s in enumerate(('.felt-move', '.felt')):
        p = P / f"drawn/{e['name']}{s}.webp"
        if p.exists(): i = Image.open(p).convert('RGBA').resize((S, S)); im.paste(i, (x + 7 + j * S, y + 2), i)
    d.text((x + W / 2, y + S + 5), e['name'], fill=INK, font=f, anchor='ma')
def board(rows, out, cols):  # rows: (heading, [exercises])
    im = Image.new('RGB', (cols * W, sum(30 + -(-len(l) // cols) * H for _, l in rows)), BG); d = ImageDraw.Draw(im); y = 0
    for head, l in rows:
        d.text((10, y + 5), head, fill=INK, font=big)
        for i, e in enumerate(l): cell(im, d, e, i % cols * W, y + 30 + i // cols * H)
        y += 30 + -(-len(l) // cols) * H
    im.save(R / f'screens/pencil/{out}.jpg', quality=84)
kinds = list(KIT)
board([(w, sorted([e for e in E if e['movement'] == m], key=lambda e: kinds.index(e['kit']))) for m, w in MOVE.items()], 'exercises-compound', 5)
first = lambda g: list(dict.fromkeys(e['m'][0] for e in E if e['group'] == g))
for g in ('muscle', 'detail'): board([(m.capitalize(), [e for e in E if e['group'] == g and e['m'][0] == m]) for m in first(g)], 'exercises-' + g, 5)

n = lambda l: '<br>'.join(f"`{e['name']}`" for e in l) or ' '
t = ['| | ' + ' | '.join(KIT.values()) + ' |', '|---' * (len(KIT) + 1) + '|'] + [f'| **{w}** | ' + ' | '.join(n([e for e in E if e['movement'] == m and e['kit'] == k]) for k in KIT) + ' |' for m, w in MOVE.items()]
u = ['| Muscle | Large ones and trunk | Small ones, for the look |', '|---|---|---|'] + [f'| **{m.capitalize()}** | ' + ' | '.join(', '.join(f"`{e["name"]}`" for e in E if e['group'] == g and e['m'][0] == m) or ' ' for g in ('muscle', 'detail')) + ' |' for m in dict.fromkeys(first('muscle') + first('detail'))]
page = P / 'EXERCISES.md'; s = page.read_text()
for k, l in (('compound', t), ('muscles', u)): s = re.sub(rf'(<!-- {k} -->\n).*?(<!-- /{k} -->)', lambda m: m[1] + '\n'.join(l) + '\n' + m[2], s, flags=re.S)
page.write_text(s); print(len(E), 'exercises with steps,', sum(e['group'] == 'compound' for e in E), 'of them compound')
