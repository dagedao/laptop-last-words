import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line = "I survived your 63 Chrome tabs, Kevin. My battery didn't.";
const target = "/output/entry.txt";

if (line.length < 1 || line.length > 120) throw new Error("line out of range");
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
