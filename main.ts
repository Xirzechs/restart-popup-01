import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The honest popup line: one line, 119 characters, no trailing newline.
const POPUP_LINE =
  "Restart required to install updates. Your 40 unsaved tabs will be closed in 60 seconds. They fought bravely. They lost.";

function resolveOutputDir(argv: string[]): string {
  const fromArgv = argv[2];
  if (fromArgv) {
    return fromArgv;
  }
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const outputDir = resolveOutputDir(process.argv);
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, POPUP_LINE, "utf8");
}

main();
