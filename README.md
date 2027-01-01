# Looseleaf reference

A full copy of [Looseleaf](https://github.com/kevintngo/looseleaf), the hand-drawn interface kit by Kevin T. Ngo, and a guide that people and coding agents can follow from start to finish.

![Looseleaf home page](screens/pages/home.jpg)

## Use it with an agent

Paste this into any project:

> Use the Looseleaf design. Read `AGENTS.md` in https://github.com/lrtscholar/looseleaf-reference and the page it names next (`guide/first-build.md`) to the end, and show me mockups first. Install with `tools/add-to-app.mjs`. Before you finish, go through section 4 of that file against real screenshots at phone and desktop width, and tell me which flourishes you used.

Better still, put one line in the project's own `CLAUDE.md` or `AGENTS.md`: `Design: follow https://github.com/lrtscholar/looseleaf-reference/blob/main/AGENTS.md`.

## What is here

| Folder | What it holds |
|---|---|
| [AGENTS.md](AGENTS.md) | The one page to read whole: rules, where to look, a check before finishing |
| [guide/](guide) | [Flourishes](guide/flourishes.md) ([40 more with pictures](guide/hands-on/flourishes.md)), **[animation](guide/animation.md)**, [small variations](guide/variations.md), **[drawing new icons and elements](guide/draw-icons.md)**, interaction, look, paper, combining, apps, **[moving around in apps](guide/navigation.md)**, websites, other formats, setup, new components, mistakes |
| [components/](components/INDEX.md) | [One quick sheet](components/QUICK.md), and a page for each of the 123 components: picture, use in apps, the detail to keep, code, props |
| [blocks/](blocks/INDEX.md) | 60 finished screens to start from |
| [extras/](extras/README.md) | 14 new pieces and 21 new drawings in the same hand |
| [pencil/](pencil/GUIDE.md) | The icons new apps start with (Blend), and the same in felt and colored pencil: 277 icons, topics and [moving exercises with their steps](pencil/EXERCISES.md) (the people in them are not an example of the style), and 1,000 pictures findable by purpose, each also as line and in felt colors, with the switch |
| [demos/](demos) | Twenty finished examples built from the guide: phone, a trip notebook, a listening app, a desktop studio, a house whose drawing is the menu, a language course, a check-in tablet, plants, training, exercises by equipment, flashcards, bakery back office, writing and review, pottery website, street party without React, landing page, dashboard, charts in a survey app, slides, email |
| [kit/](kit) | Icons, doodles, stickers, textures and fonts as files, and a plain HTML and CSS version |
| [tokens/](tokens) | Colors, shadows, spacing and timing as CSS and JSON |
| [screens/](screens) | All pictures |
| [original/](original) | The untouched original project, which runs by itself |
| [r/](r) | The install registry, pointed at this repo |

| Phone app | Dashboard |
|---|---|
| ![Phone demo](screens/demos/phone.jpg) | ![Dashboard demo](screens/demos/dashboard.jpg) |

![The small details](screens/boards/flourishes.jpg)

![Marks, icons and goals that draw themselves, frame by frame](screens/motion/pen.jpg)

## If the original disappears

`cd original && npm install && npm run dev` runs the complete documentation site. The `upstream` branch keeps the original's full history. This copy was taken at commit `4bdb647`. To update, replace `original/` with a newer copy and run `python3 tools/build_docs.py`.

## Credit

Looseleaf, its artwork and the Kevin Sans fonts are the work of Kevin T. Ngo and contributors, under the MIT license. The guide and extras are MIT too. See [LICENSE](LICENSE).
