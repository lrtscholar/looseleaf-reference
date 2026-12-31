# blocks

What the full-page blocks do beyond their parts. I drove 24 of them (sign-in, sign-up, codes, checkout, boards, planner, chat, notes, errors); the 16 sidebars, the heroes and the other marketing pages only reuse component behavior.

**The object tells the state.** This is the strongest idea in the blocks:

| Block | When | What happens to the object |
|---|---|---|
| onboarding-01 | each step ticked | line struck through, one more tally stroke, bar grows |
| onboarding-01 | last step | confetti once, bar turns **green**, the paper is **stamped ALL SET**, "Skip for now" becomes "Start writing" |
| kanban-board | note moved to Doing | a **red pin** goes through it |
| kanban-board | note moved to Done | pin off, box ticked, text struck through; each column's tally is redrawn |
| newsletter-01 | subscribed | the closed envelope below **opens and the letter stands up** |
| checkout-01 | quantity changed | the receipt rewrites its lines and circles the new total |
| calendar-planner | today | circled in red pencil; days with events have small colored dots |

**The pencil mascot (Stubby) acts out the form's state.** otp-01: waits with a letter, searches with a magnifier, sweats when the code is wrong. login-05: waves, then throws confetti. error-404: puzzled, with question marks. empty-inbox: celebrates zero. It is always small, always a sticker, and never the only sign of the state.

**Forms**
- While sending, the button turns to **dashed pencil** with the drawing spinner and a word ("Sending", "Checking"). Fields go dashed too.
- Wrong code: the boxes empty, turn red, and focus returns to the first one.
- reset-password-01: the rules are open circles that become green ticks as you type.
- checkout-01: a red box counts the problems ("10 things need a look") and each line jumps to its field. Focus goes to the first one.
- Success is a green sheet with a wax-like seal, above the form, and the form keeps what you typed.

**Copy** is short, warm and specific: "We looked under the desk, behind the stapler and in the recycling." "Checked again. Still nothing new." Agents should write states in this voice.

**Keyboard**: "/" focuses search on error-404, and the field shows a "/" key.

![Onboarding](../../screens/interactions/blocks-onboarding.jpg)

![Code check](../../screens/interactions/blocks-otp.jpg)

![Kanban](../../screens/interactions/blocks-kanban.jpg)

![Newsletter](../../screens/interactions/blocks-newsletter.jpg)

![Sign in](../../screens/interactions/blocks-login.jpg)

![Password rules and checkout errors](../../screens/interactions/blocks-reset-checkout.jpg)

![Notes, chat, planner](../../screens/interactions/blocks-notes-chat.jpg)
