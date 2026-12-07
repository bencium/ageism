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
