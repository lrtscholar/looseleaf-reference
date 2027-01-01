// A writing desk for people who write papers: where each paper stands, reading with margin comments, sources, and an
// assistant whose suggestions are accepted or refused. Copy Comments.tsx for reviewing, Assistant.tsx for suggested changes.
import { Toaster } from "@/components/ui/sonner"
import { useIsMobile } from "@/hooks/use-mobile"
import App from "./App"

const CSS = `
/* The plain reading face, for people who prefer it. Headings and marks stay in the hand. */
.face-plain p { font-family: "Source Serif 4", Georgia, "Times New Roman", serif; letter-spacing: 0; }
/* A margin note slides along the margin when its neighbors grow or leave. */
.margin-slot { transition: top var(--ll-dur-drop) var(--ll-ease-settle); }`

export default function Writing() {
  const phone = useIsMobile()
  return <><style href="writing-desk" precedence="low">{CSS}</style><App /><Toaster position={phone ? "top-center" : "bottom-right"} /></>
}
