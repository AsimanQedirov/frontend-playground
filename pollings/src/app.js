const fileInput = document.getElementById("file-input");
const fileList = document.getElementById("upload-file-list");

fileInput.addEventListener("change", (event) => {
  const files = Array.from(event.target.files || []);

  if (!files.length) {
    fileList.innerHTML = "<li>No files selected yet.</li>";
    return;
  }

  fileList.innerHTML = files
    .map(
      (file) =>
        `<li><strong>${file.name}</strong> (${(file.size / 1024).toFixed(1)} KB)</li>`,
    )
    .join("");
});

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tab-panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;

    tabs.forEach((button) => {
      const isActive = button === tab;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    panels.forEach((panel) => {
      const isActive = panel.id === `panel-${target}`;
      panel.classList.toggle("active", isActive);
      panel.hidden = !isActive;
    });
  });
});
