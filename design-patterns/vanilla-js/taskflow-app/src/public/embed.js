const eventSource = new EventSource("/events");

eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data);
  const statusEl = document.getElementById("status");
  if (statusEl) {
    statusEl.textContent = `Task status: ${JSON.stringify(data)}`;
  }
};

eventSource.onerror = (error) => {
  console.error("SSE connection error:", error);
};
