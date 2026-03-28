import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import http from "node:http";
import path from "node:path";

const serveRoot = path.resolve(process.cwd(), process.argv[2] ?? "dist");
const port = Number(process.argv[3] ?? 4173);

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);
  let filePath = path.join(serveRoot, requestUrl.pathname);

  if (requestUrl.pathname === "/") {
    filePath = path.join(serveRoot, "index.html");
  }

  try {
    const fileStats = await stat(filePath);
    if (fileStats.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
  } catch {
    response.statusCode = 404;
    response.end("Not found");
    return;
  }

  if (!existsSync(filePath)) {
    response.statusCode = 404;
    response.end("Not found");
    return;
  }

  const extension = path.extname(filePath);
  response.setHeader("Content-Type", mimeTypes[extension] ?? "text/plain; charset=utf-8");
  createReadStream(filePath).pipe(response);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Serving ${serveRoot} at http://127.0.0.1:${port}`);
});
