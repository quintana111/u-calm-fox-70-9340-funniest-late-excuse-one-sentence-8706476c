import { writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, resolve, dirname } from "node:path";

const FIRST = "A goose blocked the pavement, ";
const MIDDLE = "declared it a no-meeting zone, ";
const LAST = "and only let me through after I paid a toll of one sandwich.";

function compose(): string {
  const bits: string[] = [FIRST, MIDDLE, LAST];
  let out = "";
  for (const bit of bits) {
    out += bit;
  }
  return out;
}

function pickTarget(): string {
  const dirEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (dirEnv) {
    return join(dirEnv, "entry.txt");
  }
  const pathEnv = process.env.OUTPUT_PATH;
  if (pathEnv) {
    return pathEnv;
  }
  const arg = process.argv[2];
  if (arg) {
    const candidate = resolve(arg);
    if (existsSync(candidate) && statSync(candidate).isDirectory()) {
      return join(candidate, "entry.txt");
    }
    return candidate;
  }
  return "/output/entry.txt";
}

function main(): void {
  const text = compose();
  const target = pickTarget();
  const parent = dirname(target);
  mkdirSync(parent, { recursive: true });
  writeFileSync(target, text, "utf8");
}

main();
