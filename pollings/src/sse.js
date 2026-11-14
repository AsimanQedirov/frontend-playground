const SSE_URL = "http://localhost:3003/api/sse";

const statusEl = document.getElementById("sse-status");
const list = document.getElementById("sse-list");
const form = document.getElementById("sse-form");
const input = document.getElementById("sse-input");
const sendButton = form.querySelector("button");

function setStatus(state, label) {
  statusEl.dataset.state = state;
  statusEl.textContent = label;
}

function appendMessage(msg) {
  list.querySelector(".sse-empty")?.remove();

  const li = document.createElement("li");
  const time = document.createElement("time");
  time.dateTime = msg.at;
  time.textContent = new Date(msg.at).toLocaleTimeString();
  li.append(time, msg.text);
  list.append(li);
  list.scrollTop = list.scrollHeight;
}

// --- receiving: EventSource handles connect + auto-reconnect for you ---
const es = new EventSource(SSE_URL);

es.onopen = () => setStatus("open", "Connected");
es.onerror = () => setStatus("error", "Reconnecting…");

// fires for every "event: chat" the server writes
es.addEventListener("chat", (e) => appendMessage(JSON.parse(e.data)));

// --- sending: SSE is one-way (server → client), so we POST normally ---
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  sendButton.disabled = true;
  try {
    await fetch(SSE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    input.value = "";
  } catch (error) {
    console.error("Error sending SSE message:", error);
  } finally {
    sendButton.disabled = false;
    input.focus();
  }
});
