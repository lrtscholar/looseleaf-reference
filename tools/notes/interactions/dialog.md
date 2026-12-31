# dialog

- **Open**: the page dims under a **warm gray wash** (not black, the page stays readable) over 300 ms while the sheet **drops onto the desk**: it starts 14 px high, turned -1.2deg and 2% large, passes its resting place by 1 px, then settles (300 ms, `ll-sheet-drop`).
- The first field takes focus with its blue loop, and any text in it is selected in **highlighter yellow**.
- **Close**: faster, a 150 ms fade with a slight shrink. Escape works.
- On phones the sheet slides up from the bottom instead.

![Opening](dialog-open.jpg)
