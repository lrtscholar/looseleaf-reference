#!/usr/bin/env python3
"""Writes components/*.md and blocks/*.md (and both indexes) from the original's own docs
plus the hand-written notes in tools/notes. Run after editing a note:  python3 tools/build_docs.py"""
import json, re, pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
D = json.loads((R/'tools/data/catalog.json').read_text())
SITE = 'https://kevintngo.github.io/looseleaf'
RAW = 'https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r'
def notes(name):
    out = {}
    for l in (R/f'tools/notes/{name}.txt').read_text().splitlines():
        if l.strip() and not l.startswith('#'):
            k, *v = [x.strip() for x in l.split(' | ')]; out[k] = v
    return out
CN, BN, MK = notes('components'), notes('blocks'), notes('must-know')
DUR = {'press': 90, 'hover': 120, 'fade': 150, 'pop': 180, 'sheet': 300, 'drop': 340, 'toss': 440, 'soak': 520, 'boil': 480, 'draw': 600}
motion = {}
for l in (R/'tools/data/motion-map.txt').read_text().splitlines():
    p = [x.strip() for x in l.split('|')]
    states = [s for s in p[1].split(', ') if s] if len(p) > 1 else []
    durs = [d for d in DUR if f'--ll-dur-{d}' in l]
    motion[p[0]] = (states, durs)
cell = lambda s: re.sub(r'\s+', ' ', str(s or '')).replace('|', '\\|')
def hands(slug):
    """The hands-on pass. Written by operating the running site; pictures sit in screens/interactions."""
    f = R/f'tools/notes/interactions/{slug}.md'
    if not f.exists(): return ''
    t = re.sub(r'^# .*\n+', '', f.read_text().strip())
    t = re.sub(r'\]\((?!http|\.\./)([^)]+\.(?:jpg|png|gif))\)', r'](../screens/interactions/\1)', t)
    return re.sub(r'^(#+) ', r'#\1 ', t, flags=re.M)
def img(alt, path): return f'![{alt}](../{path})\n' if (R/path).exists() else ''
def wr(p, t):
    p = R/p; p.parent.mkdir(exist_ok=True, parents=True); p.write_text(t.rstrip()+'\n')
byslug = {c['slug'] for c in D['components']}
cats = {}
for c in D['components']:
    s = c['slug']; use, no, pair, wow = CN[s]; cats.setdefault(c['category'], []).append(c)
    st, du = motion.get(s, ([], []))
    o = [f"# {c['title']}\n", c['description']+'\n', img(f"{c['title']} examples", f'screens/components/{s}.jpg')]
    if (R/f'screens/open/{s}.jpg').exists(): o += ['Open:\n', img(f"{c['title']} open", f'screens/open/{s}.jpg')]
    sets, trap = MK[s]
    o += ['## Must know\n', f'- **Set:** {sets}'] + ([f'- **Watch:** {trap}'] if trap != '-' else []) + [f'- **Keep:** {wow}\n', '```tsx\n'+c['usage'].strip()+'\n```\n', 'That is enough to use it. The rest of this page is for looking things up.\n', '## In an app\n', f'- **Use it for:** {use}', f'- **Not for:** {no}', f'- **Goes with:** {pair}\n']
    h = hands(s)
    if h or st or du:
        o.append('## How it behaves\n')
        if h: o.append(h+'\n')
        if [x for x in st if x != 'rest']: o.append(f"Drawn states: {', '.join(st)}. They switch by CSS, so never rebuild them with background colors."+'\n')
        if du: o.append('Timings used: '+', '.join(f'{d} {DUR[d]} ms' for d in du)+'.\n')
    o += [f"Source: [`original/src/components/ui/{s}.tsx`](../original/src/components/ui/{s}.tsx). Install: `npx shadcn@latest add {RAW}/{s}.json`\n"]
    o.append('## Props\n')
    for p in c['parts']:
        o.append(f"**`{p['name']}`** {cell(p.get('description'))}\n")
        if p.get('props'):
            o += ['| Prop | Type | Default | What it does |', '|---|---|---|---|']
            o += [f"| `{q['name']}`{' (required)' if q.get('required') else ''} | `{cell(q['type'])}` | {('`'+cell(q['default'])+'`') if q.get('default') else ''} | {cell(q.get('description'))} |" for q in p['props']]
            o.append('')
    if c['examples']:
        o.append('## Examples to copy\n')
        o += [f"- [{e['title']}](../original/src/docs/examples/{s}/{e['file'] if e['file'].endswith('.tsx') else e['file']+'.tsx'}): {cell(e.get('description'))}" for e in c['examples']]; o.append('')
    if c['a11y']: o += ['## Accessibility\n'] + [f'- {a}' for a in c['a11y']] + ['']
    rel = [r for r in c['related'] if r in byslug]
    if rel: o.append('Related: '+', '.join(f'[{r}]({r}.md)' for r in rel)+f'. [All components](INDEX.md)')
    wr(f'components/{s}.md', '\n'.join(x for x in o if x is not None))
o = ['# Components: pick by need\n', 'All 123, by group. The last column is the detail that makes each one look right; do not drop it. Open a component\'s page for its picture, props, behavior and code.\n']
for cat, cs in cats.items():
    o += [f'## {cat}\n', '| Component | Use it for | Keep this detail |', '|---|---|---|']
    for c in cs:
        use, no, pair, wow = CN[c['slug']]
        o.append(f"| [{c['title']}]({c['slug']}.md) | {cell(use)} | {cell(re.split(r'(?<=[.!?]) ', wow)[0])} |")
    o.append('')
wr('components/INDEX.md', '\n'.join(o))
q = ['# Quick sheet: every component, one line each\n', 'What to set and what goes wrong, for all 123. Read down to Layout, then the groups you will use. A component\'s own page has its code and picture. All imports are `@/components/ui/<name>`.\n',
     '**Titles are plain divs** in Card, IndexCard, Item, StickyNote, Ticket, Napkin, LabelTag, Alert and Empty. For a real heading put one inside: `<CardTitle><h2>Orders</h2></CardTitle>`. `PageTitle` takes `as`. Dialog, Drawer and Sheet titles are headings already.\n',
     '**Touch:** default controls are 36 px high. On phones aim for 44: `min-h-11` on buttons, `h-11` on fields.\n']
for cat, cs in cats.items():
    q += [f'## {cat}\n', '| Component | Set | Watch |', '|---|---|---|']
    q += [f"| [{c['slug']}]({c['slug']}.md) | {MK[c['slug']][0]} | {'' if MK[c['slug']][1] == '-' else MK[c['slug']][1]} |" for c in cs] + ['']
wr('components/QUICK.md', '\n'.join(q))
bs = [b for b in D['blocks'] if b['slug'] != 'sidebar-shared']
def uses(slug):
    t = (R/f'original/src/blocks').glob(f'{slug}*'); src = ''
    for f in t:
        for g in ([f] if f.is_file() else f.rglob('*.tsx')): src += g.read_text()
    return sorted({m for m in re.findall(r'@/components/ui/([a-z0-9-]+)"', src)} & byslug)
o = ['# Whole screens: start from the nearest one\n', '20 demos and 60 finished screens. Copy the nearest, then change the words and data.\n',
     '**Look at the demos first.** They were built from this guide, are complete, move, and can be copied as they are. Pick the nearest one, read its code, then use the screens further down for single parts.\n',
     '| Demo | Start from it for | Picture |', '|---|---|---|',
     '| [phone](../demos/phone/index.tsx) | A phone app that becomes a sidebar app from `md` up: week strip, flagged cards, drawer form, tab bar. One file | [phone](../screens/demos/phone.jpg), [desktop](../screens/demos/phone-desktop.jpg) |',
     '| [plants](../demos/plants/app.tsx) | A phone app with a **detail page and history**, an add form, its own icons, a drawing that grows with each job done | [see](../screens/demos/plants.jpg) |',
     '| [training](../demos/training/index.tsx) | A phone app for a **session with a timer**: one pinned current step, an invented control to drag and load, a receipt at the end, records, a chart page | [see](../screens/demos/training.jpg) |',
     '| [workout](../demos/workout/index.tsx) | A phone app with **pictures everywhere**: navigation, link cards, exercises that move (copy the app, not the look of the people), and the switch between Blend, Felt and Pencil ([guide](../pencil/GUIDE.md)) | [see](../screens/pencil/workout.jpg) |',
     '| [moves](../demos/moves/index.tsx) | **How to do an exercise with what you have**: pick a movement, then the equipment, and the moving picture and the steps change; by muscle too. Copy the app, not the look of the people ([guide](../pencil/EXERCISES.md)) | [see](../screens/demos/moves.jpg) |',
     '| [trip](../demos/trip/index.tsx) | A phone app that shows two sides when wide: **dividers for days, a drawn map under a pull-up sheet**, stacked details, tickets | [see](../screens/demos/trip.jpg) |',
     '| [listen](../demos/listen/index.tsx) | A **player that opens from a bar**, a shelf, stacked sheets, swipes, search, a queue to reorder | [see](../screens/demos/listen.jpg) |',
     '| [fieldwork](../demos/fieldwork/index.tsx) | A **desktop tool with many things open**: tree, tabs, back and forward, Ctrl K, keys, two sheets side by side, marking text | [see](../screens/demos/fieldwork.jpg) |',
     '| [house](../demos/house/index.tsx) | Colored pencil: **a drawing that is the menu**, walking in and out, switches and sliders, the whole house set at once | [see](../screens/demos/house.jpg) |',
     '| [garden](../demos/garden/index.tsx) | Blend: **a drawing that shows what needs doing**, walking in, next and previous, **a job in seven steps**, writing things down, a diary kept in the browser | [see](../screens/demos/garden.jpg) |',
     '| [norsk](../demos/norsk/index.tsx) | Colored pencil: **a course as a trail**, full-screen lessons with three kinds of question, words collected | [see](../screens/demos/norsk.jpg) |',
     '| [checkin](../demos/checkin/index.tsx) | Colored pencil, tablet: **one question per screen**, branching, answers to go back to, signature, clears itself | [see](../screens/demos/checkin.jpg) |',
     '| [writing](../demos/writing/index.tsx) | Desktop and phone: **long reading, margin comments that are answered and resolved, suggested changes accepted or refused**, a list with search and tags | [see](../screens/demos/writing.jpg) |',
     '| [bakery](../demos/bakery/App.tsx) | A desktop back office: overview, **table with filter, sort, selection**, a status that changes, low stock, and **every loading, empty, error, saving and failed state** | [see](../screens/demos/bakery.jpg) |',
     '| [flashcards](../demos/flashcards/App.tsx) | Games and lessons: **a movement for every action**, quiz, score, streak | [see](../screens/demos/flashcards.jpg) |',
     '| [pottery](../demos/pottery/App.tsx) | A whole website: hero, classes, steps, people without photos, prices, questions, phone menu, **booking form to confirmation**, its own drawings and an invented control | [see](../screens/demos/pottery.jpg) |',
     '| [street party](../demos/street-party/index.html) | **A whole page without React**: programme with now and over, a list to tick and add to, prices, form with errors and confirmation, its own drawings | [see](../screens/demos/street-party.jpg) |',
     '| [website](../demos/website/index.tsx) | A short landing page | [see](../screens/demos/website.jpg) |',
     '| [dashboard](../demos/dashboard/index.tsx) | One page of figures: chart, receipt, table | [see](../screens/demos/dashboard.jpg) |',
     '| [charts](../demos/charts/index.tsx) | A survey app for phone and desktop, **made of charts**: a filter that redraws them, tapes and notes to drag, a guess to draw ([guide](../guide/charts.md)) | [see](../screens/demos/charts.jpg) |',
     '| [slides](../demos/slides/index.tsx), [email](../demos/email.html), [every plain class](../kit/demo.html) | A deck; an order email; the plain HTML parts | [slides](../screens/demos/slides.jpg), [email](../screens/demos/email.jpg), [plain](../screens/kit/demo.jpg) |\n',
     '## 60 screens from the original\n',
     '| Screen | Use it for | Flourish to keep |', '|---|---|---|']
for b in bs:
    s = b['slug']; use, adapt, wow = BN[s]
    src = next((str(p.relative_to(R)) for p in [R/f'original/src/blocks/{s}', R/f'original/src/blocks/{s}.tsx'] if p.exists()), None)
    u = uses(s)
    t = [f"# {b['title']}\n", b['description']+'\n', '| Desktop | Phone |', '|---|---|', f'| ![desktop](../screens/blocks/{s}.jpg) | ![phone](../screens/blocks/{s}-phone.jpg) |\n',
         f'- **Use it for:** {use}', f'- **Adapt it by:** {adapt}', f'- **Flourish to keep:** {wow}\n',
         hands(s), f'Source: [`{src}`](../{src}). Install: `npx shadcn@latest add {RAW}/{s}.json`\n',
         ('Built from: '+', '.join(f'[{x}](../components/{x}.md)' for x in u)+'\n') if u else '', 'Tags: '+', '.join(b['tags'])+'. [All screens](INDEX.md)']
    wr(f'blocks/{s}.md', '\n'.join(t)); o.append(f"| [{b['title']}]({s}.md) | {cell(use)} | {cell(wow)} |")
wr('blocks/INDEX.md', '\n'.join(o))
print(len(D['components']), 'components,', len(bs), 'screens')

# Hands-on pages that belong to no single component go to guide/hands-on/.
SLUGS = {p.stem for p in (R/'components').glob('*.md')} - {'INDEX', 'QUICK'}
GENERAL = {'00-interaction-grammar', 'flourishes', 'blocks', 'sidebars', 'pages-one-by-one', 'foundations', 'site-shell', 'static-decoration'}
out = R/'guide/hands-on'; out.mkdir(exist_ok=True)
def _link(m):
    u = m.group(1)
    if u.startswith(('http', '#', '../')): return m.group(0)
    if u.endswith(('.jpg', '.png', '.gif')): return f'](../../screens/interactions/{u})'
    return f'](../../components/{u})' if u.removesuffix('.md') in SLUGS else m.group(0)
for name in GENERAL:
    f = R/f'tools/notes/interactions/{name}.md'
    if f.exists():
        t = re.sub(r'\]\(([^)]+)\)', _link, f.read_text())
        t = re.sub(r'`([\w-]+)\.md`', lambda m: f'[{m[1]}](../../components/{m[1]}.md)' if m[1] in SLUGS else f'[{m[1]}]({m[1]}.md)' if m[1] in GENERAL else m[0], t)
        (out/f'{name}.md').write_text(t)
