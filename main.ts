import { mkdirSync, writeFileSync } from "node:fs";
// Iteration 3: Tara pairwise winner (cabbage steak 9.5/10), nutty/absurdly-rich merge, 156/160 chars.
const line = "Cabbage, butter, garlic: sear a thick wedge cut-side down, untouched 5 min, baste in nutty browned garlic butter — charred, steakhouse-sweet, absurdly rich.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line, line.length);
