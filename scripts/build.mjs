import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const sourceRoot = path.join(projectRoot, "src");
const distRoot = path.join(projectRoot, "dist");

async function copyDirectory(sourceDirectory, targetDirectory) {
  await mkdir(targetDirectory, { recursive: true });
  const entries = await readdir(sourceDirectory, { withFileTypes: true });

  await Promise.all(
    entries.map(async (entry) => {
      const sourcePath = path.join(sourceDirectory, entry.name);
      const targetPath = path.join(targetDirectory, entry.name);

      if (entry.isDirectory()) {
        await copyDirectory(sourcePath, targetPath);
        return;
      }

      const contents = await readFile(sourcePath, "utf8");
      await writeFile(targetPath, contents);
    })
  );
}

async function main() {
  const sourceStats = await stat(sourceRoot);

  if (!sourceStats.isDirectory()) {
    throw new Error("src directory is missing");
  }

  await rm(distRoot, { recursive: true, force: true });
  await copyDirectory(sourceRoot, distRoot);
  console.log(`Built static site into ${distRoot}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
