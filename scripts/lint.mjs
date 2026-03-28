import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";

const projectRoot = process.cwd();
const roots = ["src", "scripts", "tests"];
const textExtensions = new Set([".html", ".css", ".js", ".mjs", ".sh"]);
const jsExtensions = new Set([".js", ".mjs"]);
const forbiddenTokens = [
  { label: "TODO", pattern: /\bTODO\b/ },
  { label: "FIXME", pattern: /\bFIXME\b/i },
  { label: "placeholder lorem text", pattern: /lorem ipsum/i },
  { label: "TBD", pattern: /\bTBD\b/ }
];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

async function main() {
  const files = [];

  for (const root of roots) {
    files.push(...(await walk(path.join(projectRoot, root))));
  }

  files.push(path.join(projectRoot, "init.sh"));

  const failures = [];

  for (const file of files) {
    const extension = path.extname(file);
    if (!textExtensions.has(extension)) {
      continue;
    }

    const contents = await readFile(file, "utf8");

    if (/\t/.test(contents)) {
      failures.push(`${path.relative(projectRoot, file)} contains tab characters`);
    }

    if (/[ \t]+$/m.test(contents)) {
      failures.push(`${path.relative(projectRoot, file)} contains trailing whitespace`);
    }

    for (const token of forbiddenTokens) {
      if (path.relative(projectRoot, file) === "scripts/lint.mjs") {
        continue;
      }

      if (token.pattern.test(contents)) {
        failures.push(`${path.relative(projectRoot, file)} contains placeholder text matching ${token.label}`);
      }
    }

    if (jsExtensions.has(extension)) {
      const syntaxCheck = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
      if (syntaxCheck.status !== 0) {
        failures.push(`${path.relative(projectRoot, file)} failed syntax check:\n${syntaxCheck.stderr}`);
      }
    }
  }

  if (failures.length > 0) {
    console.error(failures.join("\n\n"));
    process.exitCode = 1;
    return;
  }

  console.log(`Lint passed for ${files.length} files.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
