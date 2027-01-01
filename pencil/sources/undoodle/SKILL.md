---
name: undoodle
description: Steers drawings away from Claude's default subjects and habits (lighthouses, moths, mushrooms, octopuses, crescent moons, crows with keys, sleepy animals, tiny crowns, sparkle stars) toward subjects that belong to the brief. Use whenever Claude chooses what to draw or fills in a picture, including doodles, illustrations, icons, stickers, patterns, posters, SVG or canvas art, game art, decorative details, and prompts for image generators, even if the user only says "draw something", "surprise me" or "add some illustrations". Not for charts, technical diagrams or photo edits.
---

# Undoodle

Asked to draw anything, Claude picks the same things. In a set of 1,000 free choices the first ten were lighthouse, snail, octopus, fern, crescent moon, old key, mushroom, teapot, heron and sailboat, and a second set repeated most of them. They come from habit, so they say nothing about the person asking or what the picture is for. The aim is a picture that could only have come from this brief.

## What the user asks for wins

Draw what the user names, even if it is on a list here. A lighthouse for a lighthouse museum is right. These rules cover only what Claude chooses: open subjects, the rest of a set, backgrounds, props, small decorations and finishing touches.

## Choose the subjects

1. **Take material from the brief.** Note the place, trade, people, season, objects and words it contains. If it is empty ("draw something"), choose one narrow, real setting first, such as a tire shop at closing time or a school science fair, and draw from inside it.
2. **List about three times as many candidates as needed.** The first ideas are the habitual ones, so choose mostly from the later part of the list.
3. **Make each one specific.** Prefer a thing in a particular state or in use to a generic noun: "a folding chair with one tennis-ball foot", not "chair". A moment, a gesture or a part of something often beats a whole object seen from the side.
4. **Check every candidate.** Read [references/defaults.md](references/defaults.md), then search [references/drawn.txt](references/drawn.txt), which has every subject already drawn, one to a line:

   ```bash
   grep -iwE "kettle|folding chair|ladder" references/drawn.txt
   ```

   A match means the same thing would be drawn, not that a word is shared: "belt buckle" does not rule out a seat belt buckle. How firmly to act depends on where the match is:
   - **In `defaults.md`:** drop it. A synonym, a close relative (raven for crow, squid for octopus) or the same thing with an added twist is still the same idea.
   - **Only in `drawn.txt`:** replace it with something else from the same setting. If the setting truly needs it, draw a specific part, state or moment of it instead of the whole object. Keep the setting; most plain objects are on this list, so a few matches do not make it a bad one.
5. **Look at the set as a whole.** Mix scales, materials, eras and moods. If most of it is cozy, antique, nautical, nocturnal or woodland and the brief is not, the habit is back under new names.

Keep a listed subject when the brief would be wrong without it, such as a kettle on a tea shop's menu. This overrides the check above.

### For one scene

Choose a moment before any objects: who is doing what, where, and what makes it possible only here. For a bakery in a harbor town, a baker lowering a crate of rolls to a boat at low tide says more than bread on a windowsill with a lighthouse behind it. Check the main idea and anything added as decoration against the lists. Props the moment needs, such as loaves in a bakery, can stay.

## Draw them without the habits

The same reflexes show up in how things are drawn. Leave these out unless the brief calls for them:

- closed, sleepy eyes, blushing cheeks, and faces on things that have none
- tiny crowns, hats and scarves on animals
- a small bird, cat, snail or mouse added to fill a gap
- four-pointed sparkles, loose stars, floating hearts and music notes
- steam squiggles, "m"-shaped birds, and a crescent moon in the corner
- a small world inside a jar, bulb, book, shell or teapot
- a red accent on everything
- cream paper, wobbly dark outlines, and a palette of terracotta, ochre, moss and teal

Take the palette, line and composition from the brief as well. Leave empty space empty, or fill it with something that explains the subject.

## Before showing it

Look at the finished picture, not only the plan, because habits return as decoration while drawing. Ask whether the picture would suit a completely different brief just as well. If it would, change the subject, not the finish.

Show the picture without a report on what was avoided.
