// Strength training on a phone: today's lifts, a rest timer, finishing, records, and one lift with its history.
// bar-loader.tsx is an invented control: you load the bar with plates and slide over strokes to count repetitions.
import "@/components/extras/art/register"
import { Toaster } from "@/components/ui/sonner"
import { App } from "./app"

export default function Training() {
  return <><App /><Toaster position="top-center" /></>
}
