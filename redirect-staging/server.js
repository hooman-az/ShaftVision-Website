const http = require("node:http");

const TARGET_ORIGIN = "https://shaftvision.com";

const server = http.createServer((req, res) => {
  // HTTP requests do not carry URL fragments. Keep the original path and
  // query string, but never allow the incoming request to change the host.
  const requestTarget = req.url || "/";
  const safeTarget =
    requestTarget.startsWith("/") && !requestTarget.startsWith("//")
      ? requestTarget
      : "/";

  res.writeHead(301, {
    Location: TARGET_ORIGIN + safeTarget,
    "Cache-Control": "public, max-age=300",
    "X-Robots-Tag": "noindex"
  });
  res.end();
});

const port = Number(process.env.PORT || 10000);
server.listen(port, "0.0.0.0", () => {
  console.log(`Redirect staging server listening on ${port}`);
});
