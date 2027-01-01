import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { GROK_CREDIT_TEXT } from "../src/grokCredit.js";

const CREDIT = GROK_CREDIT_TEXT;
const distDir = join(import.meta.dirname, "..", "dist");

function walk(dir) {
  const entries = readdirSync(dir);
  const files = [];
  for (const name of entries) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      files.push(...walk(path));
    } else {
      files.push(path);
    }
  }
  return files;
}

let found = false;
for (const file of walk(distDir)) {
  if (!/\.(html|js|css)$/.test(file)) continue;
  const text = readFileSync(file, "utf8");
  if (text.includes(CREDIT)) {
    found = true;
    break;
  }
}

if (!found) {
  console.error(`verify-grok-credit: "${CREDIT}" not found in dist/ after build`);
  process.exit(1);
}

console.log(`verify-grok-credit: ok — "${CREDIT}" present in production bundle`);