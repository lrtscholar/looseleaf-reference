// Two small felt icons the set does not have, for the round button's notes.
import { icons } from "@/lib/ink/art/icons"
import { defineIcons } from "@/lib/ink/art/types"

Object.assign(icons, defineIcons({
  basket: {
    tags: ["harvest", "picked"], accent: "tangerine", grid: 24,
    parts: [
      ["f", "acc", "M4.9 11.9 L20.2 11.7 L18 20.3 L7.4 20.5 Z"],
      ["s", "M3.1 10.8 L20.9 10.6 L18.2 20.6 L6.1 20.8 Z", 1.1],
      ["s", "M6.4 10.6 Q11.8 -2.2 17.7 10.4", 1.05],
      ["s", "M5.6 15.6 L18.9 15.4", 0.8],
    ],
    small: [["s", "M2.6 10.6 L21.4 10.4 L18.6 21.2 L5.6 21.4 Z", 1.15], ["s", "M6.2 10.4 Q11.8 -3 17.9 10.2", 1.1]],
  },
  sprout: {
    tags: ["sow", "seedling"], accent: "grass", grid: 24,
    parts: [
      ["f", "acc", "M12.8 11.6 Q13.8 6.2 20.7 5.9 Q20 11.8 12.8 11.6 Z"],
      ["s", "M12.1 20.6 Q12.6 15.6 11.9 11.2", 1.1],
      ["s", "M11.9 11.3 Q12.6 5 20.3 4.6 Q19.9 11.2 11.9 11.3 Z", 1.1],
      ["s", "M12 14.6 Q10.9 9.2 3.8 8.9 Q4.5 14.8 12 14.6 Z", 1.1],
      ["s", "M5.4 20.9 Q11.8 19.8 18.9 20.8", 1],
    ],
    small: [["s", "M12.1 20.6 L11.9 11.2", 1.15], ["s", "M11.9 11.6 Q12.4 4.2 21 3.9 Q20.4 11.6 11.9 11.6 Z", 1.15], ["s", "M12 15.4 Q11 9 3 8.6 Q3.8 15.6 12 15.4 Z", 1.15], ["s", "M5 21.2 L19.2 21", 1.05]],
  },
}))
