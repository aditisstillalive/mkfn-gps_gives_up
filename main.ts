// Where the GPS Finally Gives Up: entry program.
// Writes the one line a navigation device says out loud when it gives up on you to /output/entry.txt.
// Gate: UTF-8 text of 1 to 200 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

// The GPS gives up by quietly redefining success, in its own flat prompt voice.
// Revision 2: end on a small act of betrayal (criterion 2) instead of a neutral sign-off.
// Review: one escalating "where" beat in the device's voice before the punchline.
const LINE = "Where are you. Where are you going. Where did you think this was going. Destination updated to your current location. You have arrived. Please rate your journey.";

// Stock GPS jokes the brief marks down; the line must not lean on them.
const STOCK = [/recalculat/i, /signal/i, /fastest route/i];

function check(text: string): string {
  const t = text.trim();
  const size = Math.max([...t].length, Buffer.byteLength(t, "utf8"));
  if (size < 1 || size > LIMIT) throw new Error(`entry is ${size} chars/bytes; the gate allows 1-${LIMIT}`);
  const stock = STOCK.filter((re) => re.test(t));
  if (stock.length) throw new Error(`line leans on stock wording: ${stock.join(", ")}`);
  return t;
}

const text = check(LINE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${[...text].length} chars to ${join(outDir, "entry.txt")}`);
