// make.fun entry: "One Packet, One Genius Upgrade" — one vivid sentence
// naming the single best real-world upgrade for a packet of instant
// noodles. Competition: u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.
//
// The upgrade is a single egg, cracked straight into the boiling broth
// and stirred into ribbons: it costs almost nothing, any home cook can
// do it tonight, and it changes the bowl twice over — the golden ribbons
// cling to every noodle and the broth turns rich and silky, so a
// three-minute packet suddenly eats like a slow-simmered restaurant bowl.
//
// The program writes the sentence to entry.txt in MAKEFUN_OUTPUT_DIR
// (or /output), using only the Node.js standard library. Its output is
// fully deterministic: run it twice and the bytes are identical.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The upgrade in two beats — the egg swirled into golden ribbons, and
// the bowl's transformation from instant to slow-cooked — joined into
// the one submitted sentence.
const entryFirst =
  'Crack an egg into the boiling broth and stir it into silky ribbons that wrap each ';
const entrySecond =
  'noodle in gold — the whole bowl suddenly tastes slow-cooked, not instant.';
const entry = entryFirst + entrySecond;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const entryPath = join(targetDir, 'entry.txt');
writeFileSync(entryPath, entry, 'utf8');
console.log(`Noodle upgrade written to ${entryPath}`);
