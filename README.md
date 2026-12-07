# CV age-cue audit

See what age range your own CV and LinkedIn profile might suggest to a reader. The skill shows its evidence, explains its assumptions and gives a broad impression when your documents support one.

## Open the workflow

Open the [CV age-cue audit launcher](https://bencium.github.io/ageism/) and choose ChatGPT, Claude or Gemini. ChatGPT starts the chat. In Claude, press **Send** on the prefilled prompt. Gemini opens at the upload question. Choose **Continue this chat** to open your own copy before attaching your files. If your account can’t start or continue the chat, the launcher also provides the starter prompt.

## Install the reusable skill

The [skill instructions](skills/cv-age-cue-audit/SKILL.md) use the Agent Skills format. The prompt asks the app to use its skill setup when available and start the audit by asking for your documents. The launcher includes downloads for accounts that install the skill through settings.

- ChatGPT workspaces with Skills can upload the skill through Plugins, Skills, Add, then Upload from your computer. [ChatGPT Skills documentation](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
- Claude accepts the ZIP package through Customize, Skills, Create skill, then Upload a skill. [Claude Skills documentation](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- Gemini accounts with Skills can upload the standalone `SKILL.md` through Customize, Skills, Create, then Upload. [Gemini Skills documentation](https://support.google.com/gemini/answer/17094296)

## What the result means

This is an applicant self-audit. The age range is an estimate of an impression, based on the visible timeline and stated assumptions. The skill reports when evidence is too weak to estimate a range. Its confidence labels describe the available evidence. Measuring prediction accuracy would require a separate study with actual reviewers or software configurations.

Research on [implicit cues in CVs](https://doi.org/10.3389/fpsyg.2017.01321) and [human screening of LinkedIn profiles](https://doi.org/10.1016/j.chb.2024.108430) motivates looking at how readers interpret application materials. Those studies measured assessments in experiments. The skill's range rules are a transparent heuristic.

## Refresh the public downloads

Run `python3 tools/build-release.py` after editing the canonical skill or launcher template. The script regenerates the launch page, starter prompt, standalone skill and ZIP package under `docs/`.

The Gemini link opens a snapshot of the skill and its first question. When the skill changes or the snapshot expires, start a fresh Gemini chat using the updated instructions, share it after the first question, and update `GEMINI_URL` in `tools/build-release.py`. Share the starter before uploading any documents. [Gemini shared chat help](https://support.google.com/gemini/answer/13743730)
