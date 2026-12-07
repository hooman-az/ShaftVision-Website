const http = require("node:http");

const TARGET_ORIGIN = "https://shaftvision.com";

const server = http.createServer((req, res) => {
  // req.url contains the original path and query string. URL fragments
  // are browser-side and are not sent in HTTP requests.
  const requestPath = req.url || "/";
  const destination = new URL(requestPath, TARGET_ORIGIN);

  res.writeHead(301, {
    Location: destination.toString(),
    "Cache-Control": "public, max-age=300",
    "X-Robots-Tag": "noindex"
  });
  res.end();
});

const port = Number(process.env.PORT || 10000);
server.listen(port, "0.0.0.0", () => {
  console.log(`Redirect staging server listening on ${port}`);
});
