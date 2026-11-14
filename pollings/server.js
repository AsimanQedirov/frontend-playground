const http = require("http");
const { URL } = require("url");
const fs = require("node:fs");

const socketServer = require("./src/ws-server");

const streamQueue = {
  queueInProgress: false,
  queue: [],
  push: function (stream) {
    this.queue.push(stream);
  },
  pop: function () {
    if (this.isEmpty()) {
      return "";
    }

    const firstItem = this.queue[0];
    this.queue.splice(0, 1);
    return firstItem;
  },
  isEmpty: function () {
    return this.queue.length === 0;
  },
};

function startStream() {
  if (streamQueue.queueInProgress) {
    return;
  }
  streamQueue.queueInProgress = true;
  const stream = fs.createReadStream("./nodejs_stream_buffer_practice.txt", {
    encoding: "utf8",
    highWaterMark: 1024,
  });

  stream.on("data", (chunk) => {
    streamQueue.push(chunk);
  });

  stream.on("end", () => {
    streamQueue.queueInProgress = false;
    // Handle end of stream
  });
}

let clients = [];
const messages = [];
const sseClients = new Set();

// SSE :

function writeSseEvent(res, msg) {
  res.write(`id: ${msg.id}\nevent: chat\ndata: ${JSON.stringify(msg)}\n\n`);
}

const sseClient = new Set();

function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    const method = req.method ? req.method.toUpperCase() : "";

    if (["GET", "DELETE", "OPTIONS", "HEAD"].includes(method)) {
      resolve({});
      return;
    }

    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      if (!body) {
        resolve({});
        return;
      }

      try {
        const contentType = req.headers["content-type"] || "";
        const parsedBody = contentType.includes("application/json")
          ? JSON.parse(body)
          : body;

        resolve(parsedBody);
      } catch (error) {
        reject(new Error("Invalid JSON payload"));
      }
    });

    req.on("error", (error) => reject(error));
  });
}

const routes = {
  GET: {
    "/api/health": (req, res) => {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok", service: "pollings-api" }));
    },
    "/api/polls": (req, res) => {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          polls: [
            { id: 1, question: "What should we build next?", votes: 12 },
            { id: 2, question: "Best time for a team meeting?", votes: 8 },
          ],
        }),
      );
    },
    "/api/polls/short": (req, res) => {
      res.writeHead(200, { "Content-Type": "application/json" });
      startStream();
      res.end(
        JSON.stringify({
          chunk: streamQueue.pop()?.toString(),
          streamsFinished: !streamQueue.queueInProgress,
        }),
      );
    },

    "/api/polls/long": (req, res) => {
      const client = {
        res,
        timeout: null,
      };

      client.timeout = setTimeout(() => {
        clients = clients.filter((c) => c !== client);

        client.res.end({ type: "closed", message: "Connection closed" });
      }, 30000);

      clients.push(client);
    },

    "/api/sse": (req, res) => {
      res.writeHead(200, {
        "Content-Type": "text/event-stream", // ← the one that makes it SSE
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      });

      // tell the browser how long to wait before auto-reconnecting
      res.write("retry: 3000\n\n");

      console.log(req.headers["last-event-id"]);

      sseClient.add(res);

      res.on("close", () => {
        sseClient.delete(res);
      });
    },
  },
  POST: {
    "/api/polls": (req, res) => {
      const payload = req.body || {};

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Poll created",
          poll: {
            id: Date.now(),
            question: payload.question || "Untitled poll",
            options: payload.options || [],
          },
        }),
      );
    },
    "/api/polls/long": (req, res) => {
      const waitingClients = [...clients];

      clients = [];
      waitingClients.forEach((client) => {
        client.res.writeHead(200, { "Content-Type": "application/json" });
        clearTimeout(client.timeout);
        client.res.end(
          JSON.stringify({ type: "open", message: req.body.text }),
        );
      });

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end("Message sent");
    },
    "/api/sse": (req, res) => {
      const msg = {
        text: req.body.text || "",
        at: new Date().toISOString(),
      };

      sseClient.forEach((client) => writeSseEvent(client, msg));

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(msg));
    },
  },
};

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method.toUpperCase() === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const method = req.method.toUpperCase();
  const routeHandler = routes[method]?.[url.pathname];

  if (routeHandler) {
    parseRequestBody(req)
      .then((body) => {
        req.body = body;
        routeHandler(req, res);
      })
      .catch((error) => {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({ error: error.message || "Invalid request body" }),
        );
      });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Route not found" }));
});

const PORT = 3003;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  socketServer(server);
});
