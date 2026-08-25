---
name: template-skill
description: Starter template for a new skill, showing the right way to use the optional scripts/, references/, and assets/ folders. Copy this folder to scaffold a new skill.
---

Copy this folder, rename it to your skill's name, and replace this file's
`name`, `description`, and instructions below.

## Example task: write a greeting card

A skill only needs `SKILL.md`. Add these folders when useful and delete them when not.
The steps below call each one the way a real skill would.

1. Run `scripts/example.py <name>` to generate the greeting line.
   Put deterministic logic in a script so Claude runs it instead of reinventing it, keeping the output consistent every time.
2. Read `references/example.md` for the tone and formatting rules before writing the card. Keep detail like this in a reference file so it only loads when the task needs it, instead of filling context every time.
3. Copy `assets/example.txt` and fill in the `{{greeting}}` and `{{name}}` placeholders.
  Assets are files Claude copies or edits in place, not text meant to be read into context.

## Learn more

- [AgentSkills spec](https://agentskills.io/specification)
- [Anthropic's skills repo](https://github.com/anthropics/skills) (real examples)
- [Agent Skills docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
