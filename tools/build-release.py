from html import escape
from pathlib import Path
from urllib.parse import urlencode
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


root = Path(__file__).resolve().parents[1]
skill = root / "skills" / "cv-age-cue-audit" / "SKILL.md"
public = root / "docs"
source = skill.read_bytes()
_, _, instructions = source.decode("utf-8").split("---", 2)
prompt = (
    "Start the CV age-cue audit for me now. Use the installed cv-age-cue-audit "
    "skill if it is available. Otherwise, if this chat can create a reusable "
    "skill, use its built-in skill setup to create cv-age-cue-audit from "
    "https://bencium.github.io/ageism/SKILL.md or the identical instructions below. "
    "Show any install confirmation the chat app requires and report installation only "
    "if the app confirms it. Use this chat to continue when saving the skill is unavailable. "
    "In your first reply, ask me to upload my own CV and my LinkedIn PDF or pasted profile "
    "text. Start with that question even if saving the skill takes another step. "
    "Do not run shell commands or send document contents elsewhere.\n"
    f"{instructions.rstrip()}\n"
)

template = (root / "tools" / "launcher.html").read_text(encoding="utf-8")
replacements = {
    "CHATGPT_URL": "https://chatgpt.com/?" + urlencode({"q": prompt}),
    "CLAUDE_URL": "https://claude.ai/new?" + urlencode({"q": prompt}),
    "GEMINI_URL": "https://gemini.google.com/app?" + urlencode({"prompt": prompt}),
    "STARTER_PROMPT": prompt,
}
for name, value in replacements.items():
    template = template.replace(f"@{name}@", escape(value))

(public / "index.html").write_text(template, encoding="utf-8")
(public / "SKILL.md").write_bytes(source)
(public / "prompt.txt").write_text(prompt, encoding="utf-8")
with ZipFile(public / "cv-age-cue-audit.zip", "w") as package:
    entry = ZipInfo("cv-age-cue-audit/SKILL.md")
    package.writestr(entry, source, compress_type=ZIP_DEFLATED)
