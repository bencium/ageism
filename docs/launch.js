const apps = {
  chatgpt: {
    name: "ChatGPT",
    url: "https://chatgpt.com/",
    file: "cv-age-cue-audit.zip",
    download: "Download skill ZIP",
    install: "In an eligible ChatGPT workspace, go to Plugins → Skills → Add → Upload from your computer. Review and install the downloaded package.",
    guide: "https://help.openai.com/en/articles/20001066-skills-in-chatgpt",
  },
  claude: {
    name: "Claude",
    url: "https://claude.ai/new",
    file: "cv-age-cue-audit.zip",
    download: "Download skill ZIP",
    install: "In Claude, go to Customize → Skills → Create skill → Upload a skill. Select the downloaded ZIP.",
    guide: "https://support.claude.com/en/articles/12512180-use-skills-in-claude",
  },
  gemini: {
    name: "Gemini",
    url: "https://gemini.google.com/app",
    file: "SKILL.md",
    download: "Download SKILL.md",
    install: "In a Gemini account with Skills, go to Customize → Skills → Create → Upload. Select the downloaded SKILL.md and review it before creating the skill.",
    guide: "https://support.google.com/gemini/answer/17094296",
  },
};

const requestedApp = new URLSearchParams(window.location.search).get("app");
const appId = Object.hasOwn(apps, requestedApp) ? requestedApp : "chatgpt";
const app = apps[appId];
const find = (id) => document.getElementById(id);
const openChat = find("open-chat");
const copy = find("copy-prompt");
const promptField = find("prompt");
const status = find("status");

document.title = `CV age-cue audit for ${app.name}`;
find(`nav-${appId}`).setAttribute("aria-current", "page");
find("launch-title").textContent = `Start in ${app.name}`;
openChat.href = app.url;
openChat.textContent = `Open ${app.name}`;
find("install-help").textContent = app.install;
find("download").href = `./${app.file}`;
find("download").textContent = app.download;
find("install-docs").href = app.guide;

async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(promptField.value);
    status.textContent = `Prompt copied. Paste it into ${app.name} and send it.`;
  } catch {
    promptField.closest("details").open = true;
    promptField.focus();
    promptField.select();
    status.textContent = "Copy the selected prompt, then paste it into your chat.";
  }
}

async function loadPrompt() {
  try {
    const response = await fetch("./prompt.txt", { credentials: "omit" });
    if (!response.ok) throw new Error("Starter prompt unavailable");
    promptField.value = await response.text();
    copy.disabled = false;
    copy.addEventListener("click", copyPrompt);
    openChat.addEventListener("click", copyPrompt);
    openChat.textContent = `Copy prompt and open ${app.name}`;
    find("launch-help").textContent = `Paste the copied prompt into ${app.name} and send it. The audit will ask for your two documents.`;

    if (appId === "claude") {
      const desktop = find("open-desktop");
      desktop.href = `claude://claude.ai/new?q=${encodeURIComponent(promptField.value)}`;
      desktop.hidden = false;
    }
  } catch {
    status.textContent = "Use the plain-text prompt link below to copy the starter prompt.";
    promptField.closest("details").open = true;
  }
}

loadPrompt();
