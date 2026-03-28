import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const distRoot = path.join(projectRoot, "dist");

async function readDistFile(fileName) {
  return readFile(path.join(distRoot, fileName), "utf8");
}

async function main() {
  const [home, deals, detail, methodology] = await Promise.all([
    readDistFile("index.html"),
    readDistFile("deals.html"),
    readDistFile("detail.html"),
    readDistFile("methodology.html")
  ]);

  assert.match(home, /San Diego Europe Desk/);
  assert.match(home, /Browse current routes/);
  assert.match(deals, /id="results-grid"/);
  assert.match(deals, /Best of SAN \+ LAX/);
  assert.match(detail, /id="detail-root"/);
  assert.match(methodology, /Curated route sample, not a full Europe fare engine/);

  console.log("Smoke check passed for built static pages.");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
