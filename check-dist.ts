#!/usr/bin/env node
/**
 * Script to check that each built file still holds the theme, utilities and keyframes.
 * A Tailwind CLI that drops them would otherwise produce a nearly empty file.
 */

import { readFileSync } from "fs";
import { resolve } from "path";

const blocks = ["@theme", "@utility", "@keyframes"];

let failed = false;
for (const file of process.argv.slice(2).map((arg) => resolve(arg))) {
  const content = readFileSync(file, "utf-8");
  const counts = blocks.map((block) => `${block}: ${content.split(block).length - 1}`);
  if (blocks.some((block) => !content.includes(block))) {
    console.error(`${file} is missing blocks (${counts.join(", ")})`);
    failed = true;
  } else {
    console.log(`Checked ${file} (${counts.join(", ")})`);
  }
}

if (failed) process.exit(1);
