from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


root = Path(__file__).resolve().parents[1]
skill = root / "skills" / "cv-age-cue-audit" / "SKILL.md"
public = root / "docs"
source = skill.read_bytes()
_, _, instructions = source.decode("utf-8").split("---", 2)
prompt = (
    "Run the CV age-cue audit below for me. Use the installed cv-age-cue-audit "
    "skill if available, or use the supplied instructions in this chat.\n"
    f"{instructions.rstrip()}\n"
)

(public / "SKILL.md").write_bytes(source)
(public / "prompt.txt").write_text(prompt, encoding="utf-8")
with ZipFile(public / "cv-age-cue-audit.zip", "w") as package:
    entry = ZipInfo("cv-age-cue-audit/SKILL.md")
    package.writestr(entry, source, compress_type=ZIP_DEFLATED)
