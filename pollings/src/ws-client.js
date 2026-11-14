let ws;
let retryDelay = 1000;
const joinedRooms = new Set();
const outbox = []; // messages sent while disconnected

const button = document.getElementById("ws-toggle");

function showOnUi(text) {
  let output = document.getElementById("ws-output");
  if (!output) {
    output = document.createElement("pre");
    output.id = "ws-output";
    output.style.position = "fixed";
    output.style.right = "12px";
    output.style.bottom = "12px";
    output.style.maxWidth = "420px";
    output.style.maxHeight = "180px";
    output.style.overflow = "auto";
    output.style.whiteSpace = "pre-wrap";
    output.style.background = "rgba(0,0,0,.8)";
    output.style.color = "#fff";
    output.style.padding = "8px 10px";
    output.style.borderRadius = "8px";
    output.style.fontSize = "12px";
    output.style.zIndex = "9999";
    document.body.appendChild(output);
  }

  output.textContent = `${output.textContent ? `${output.textContent}\n` : ""}${text}`;
}

function connect() {
  ws = new WebSocket(`http://localhost:3003/ws`);

  ws.onopen = () => {
    retryDelay = 1000;
    for (const room of joinedRooms)
      ws.send(JSON.stringify({ type: "join", room })); // re-join after reconnect
    while (outbox.length) ws.send(outbox.shift()); // flush queued messages
  };

  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    switch (msg.type) {
      case "get":
        console.log("Received get message:", msg);
        showOnUi(`get: ${JSON.stringify(msg)}`);
        break;
      case "typing":
        showTyping(msg.user);
        break;
      case "order-status":
        showOrderStatus(msg);
        break;
      case "error":
        console.warn(msg.error);
        break;
    }
  };

  button.addEventListener("click", () => {
    ws.send(JSON.stringify({ type: "chat", text: "Hello, world!" }));
  });
  //   ws.onclose = (e) => {
  //     if (e.code === 1000) return;                   // we closed it on purpose
  //     setTimeout(connect, retryDelay);               // reconnect: YOUR job (unlike SSE)
  //     retryDelay = Math.min(retryDelay * 2, 30_000);
  //   };
}

// function send(data) {
//   const raw = JSON.stringify(data);
//   if (ws?.readyState === WebSocket.OPEN) ws.send(raw);
//   else outbox.push(raw);                           // not connected → send later
// }

function joinRoom(room) {
  joinedRooms.add(room);
  send({ type: "join", room });
}

connect();
// joinRoom('qa-team');
// send({ type: 'chat', room: 'qa-team', text: 'hello' });
