# CV age-cue audit

See what age range your own CV and LinkedIn profile might suggest to a reader. The skill shows its evidence, explains its assumptions and gives a broad impression when your documents support one.

## Open the workflow

- [ChatGPT](https://bencium.github.io/ageism/?app=chatgpt)
- [Claude](https://bencium.github.io/ageism/?app=claude)
- [Gemini](https://bencium.github.io/ageism/?app=gemini)

Each page gives you the starter prompt and opens the chat app. Paste the prompt to begin. Attach your own CV and LinkedIn PDF or paste your profile text in the chat. The launch pages handle only the generic skill and starter prompt.

## Install the reusable skill

The [skill instructions](skills/cv-age-cue-audit/SKILL.md) use the Agent Skills format. The launch pages include downloads and the installation steps each platform supports. The starter prompt also works in a regular chat.

- ChatGPT workspaces with Skills can upload the skill through Plugins, Skills, Add, then Upload from your computer. [ChatGPT Skills documentation](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
- Claude accepts the ZIP package through Customize, Skills, Create skill, then Upload a skill. [Claude Skills documentation](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- Gemini accounts with Skills can upload the standalone `SKILL.md` through Customize, Skills, Create, then Upload. [Gemini Skills documentation](https://support.google.com/gemini/answer/17094296)

## What the result means

This is an applicant self-audit. The age range is an estimate of an impression, based on the visible timeline and stated assumptions. The skill reports when evidence is too weak to estimate a range. Its confidence labels describe the available evidence. Measuring prediction accuracy would require a separate study with actual reviewers or software configurations.

Research on [implicit cues in CVs](https://doi.org/10.3389/fpsyg.2017.01321) and [human screening of LinkedIn profiles](https://doi.org/10.1016/j.chb.2024.108430) motivates looking at how readers interpret application materials. Those studies measured assessments in experiments. The skill's range rules are a transparent heuristic.

## Refresh the public downloads

Run `python3 tools/build-release.py` after editing the canonical skill. The script regenerates the starter prompt, standalone skill and ZIP package under `docs/`.
