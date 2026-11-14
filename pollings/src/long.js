const longPollingUI = document.getElementById("long-polling-ui");

const backend_url = "http://localhost:3003";

const messages = [];
let attempt = null;
const MAX_ATTEMPT = 5;

function updateUI() {
  longPollingUI.innerHTML = messages
    .map((msg) => `<p>${msg.message}</p>`)
    .join("");
}
async function startLongPolling() {
  try {
    const response = await fetch(`${backend_url}/api/polls/long`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    messages.push(data);

    // Update the UI with the new message
    updateUI();

    startLongPolling();
  } catch (error) {
    console.error("Error fetching long polling data:", error);
    if (attempt < MAX_ATTEMPT) {
      attempt = setTimeout(startLongPolling, 5000); // Retry after 5 seconds
      return;
    }
    clearTimeout(attempt);
  }
}

startLongPolling();
