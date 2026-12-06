const promptField = document.getElementById("prompt");
const copyButton = document.getElementById("copy-prompt");
const status = document.getElementById("status");

function copyPrompt() {
  return navigator.clipboard.writeText(promptField.value);
}

copyButton.disabled = false;
copyButton.addEventListener("click", async () => {
  try {
    await copyPrompt();
    status.textContent = "Prompt copied.";
  } catch {
    promptField.focus();
    promptField.select();
    status.textContent = "Copy the selected prompt.";
  }
});

for (const link of document.querySelectorAll("[data-launch]")) {
  link.addEventListener("click", async (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!navigator.clipboard) return;

    event.preventDefault();
    await copyPrompt().catch(() => {});
    window.location.assign(link.href);
  });
}
