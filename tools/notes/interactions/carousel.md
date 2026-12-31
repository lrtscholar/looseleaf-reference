# carousel

- **Pagination can be tally marks**: four strokes and a slash make five. The current slide's stroke is a bold blue pen mark, the rest thin pencil. Hovering a stroke puts a dab of yellow behind it.
- Arrows are square white buttons (yellow on hover, dashed when there is no more).
- The autoplay button swaps "Pause" and "Play", and its yellow swipe re-wipes when the label changes.

**Bug in the original, worth fixing in a copy:** the arrows are centered with `-translate-y-1/2`, and the button's press state sets its own translate, so while the mouse is down the arrow **jumps about 17 px down** and springs back. Center them with `inset-y-0 my-auto` instead.

![Tally pagination](carousel-tally.jpg)
