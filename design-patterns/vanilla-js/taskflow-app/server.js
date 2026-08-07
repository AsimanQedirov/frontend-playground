const express = require("express");
const app = express();
const path = require("path");
const TaskEventEmitter = require("./src/events/task.event-emitter");

const PORT = process.env.PORT || 3030;

app.use(express.json());

require("./src/routes")(app);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "src/public/index.html"));
});

app.get("/events", (req, res) => {
  res.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });
  res.flushHeaders();

  const taskEventEmitter = new TaskEventEmitter();
  const onStatusChanged = (data) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };
  taskEventEmitter.on("task-status-changed", onStatusChanged);

  req.on("close", () => {
    taskEventEmitter.off("task-status-changed", onStatusChanged);
  });
});

app.use(express.static(path.join(__dirname, "src/public")));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
