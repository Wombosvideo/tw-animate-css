#!/usr/bin/env node
/**
 * Script to minify the source CSS with Lightning CSS alone.
 * The Tailwind CLI compiles any file holding `@theme` since 4.1.14, which drops every unused block,
 * so the library's source CSS is only minified here, the way the CLI passed it through before.
 */

import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { transform } from "lightningcss";

const [input, output] = process.argv.slice(2).map((arg) => resolve(arg));
if (!input || !output) {
  console.error("Usage: node minify.ts <input-file> <output-file>");
  process.exit(1);
}

// Lightning CSS does not know Tailwind's own at-rules and keeps them as written, so only other warnings matter.
const tailwindAtRules = ["custom-variant", "theme", "utility"];

function minify(code: Uint8Array) {
  const result = transform({ filename: input, code, minify: true, errorRecovery: true });
  const warnings = result.warnings.filter(
    (warning) => !(warning.type === "AtRuleInvalid" && tailwindAtRules.includes(warning.value)),
  );
  for (const warning of warnings) {
    console.error(
      `${warning.loc.filename}:${warning.loc.line}:${warning.loc.column} ${warning.message}`,
    );
  }
  if (warnings.length) process.exit(1);
  return result.code;
}

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, minify(minify(readFileSync(input))));
console.log(`Minified ${input} to ${output}`);
