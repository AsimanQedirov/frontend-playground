console.log("Short poll data initialized.");

const backend_url = "http://localhost:3003";

const ui = document.getElementById("short-polling-ui");

const streams = [];

let intervalId = setInterval(() => {
  fetch(`${backend_url}/api/polls/short`)
    .then((response) => response.json())
    .then((data) => {
      console.log("Short poll data:", data);

      const pollData = JSON.stringify(data.chunk);

      const isStreamFinished = data.streamsFinished;

      if (isStreamFinished) {
        clearInterval(intervalId);
      }
      streams.push(pollData);
      const combinedText = streams
        .toString()
        .concat(streams.slice(0, -1).join(" "))
        .replace(/\\n/g, "\n")
        .replace(/\r?\n/g, "<br>");
      ui.innerHTML = `<p style="white-space: pre-wrap;"><strong>${combinedText}</strong></p>`;
    })
    .catch((error) => {
      console.error("Error fetching short poll data:", error);
    });
}, 5000);
