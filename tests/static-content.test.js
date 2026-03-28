import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const htmlFiles = [
  "src/index.html",
  "src/deals.html",
  "src/detail.html",
  "src/methodology.html"
];

test("core pages exist with the expected route entry points", async () => {
  const contents = await Promise.all(htmlFiles.map((file) => readFile(file, "utf8")));
  assert.match(contents[0], /San Diego Europe Desk/);
  assert.match(contents[1], /id="deals-form"/);
  assert.match(contents[2], /id="detail-root"/);
  assert.match(contents[3], /Methodology/);
});
