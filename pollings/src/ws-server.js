let WebSocketServer;

try {
  WebSocketServer = require("ws").WebSocketServer;
} catch (error) {
  if (error.code !== "MODULE_NOT_FOUND" || !error.message.includes("'ws'")) {
    throw error;
  }

  WebSocketServer = null;
}

function startWebSocketServer(server) {
  if (!WebSocketServer) {
    console.warn(
      "WebSocket server is disabled because the 'ws' package is not installed.",
    );
    return null;
  }

  const wss = new WebSocketServer({ server, path: "/ws" });

  wss.on("connection", (ws) => {
    console.log("WebSocket connection established");

    ws.on("message", (data) => {
      console.log("Received message:", data.toString());
      const msg = JSON.parse(data.toString());
      const type = msg.type;
      console.log("Message type:", type);
      switch (type) {
        case "join":
          // Handle join message
          break;
        case "chat":
          // Handle chat message
          ws.send(JSON.stringify({ type: "get", text: "Hello, world!" }));
          break;
        default:
          console.warn("Unhandled message type:", data.toString());
      }
    });
  });

  return wss;
}

module.exports = startWebSocketServer;
