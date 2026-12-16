const http = require("http");
const express = require("express");
const { server: wisp } = require("@mercuryworkshop/wisp-js");

const app = express();
const server = http.createServer(app);

// Basic health check route
app.get("/", (req, res) => {
  res.send("Wisp server is running!");
});

// Route WebSocket upgrade requests to Wisp
server.on("upgrade", (req, socket, head) => {
  if (req.url.endsWith("/wisp/")) {
    wisp.routeRequest(req, socket, head);
  } else {
    socket.end();
  }
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`Wisp server listening on port ${PORT}`);
});
