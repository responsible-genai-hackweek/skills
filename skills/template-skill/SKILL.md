---
name: template-skill
description: Starter template for a new skill, showing the optional scripts/, references/, and assets/ folders. Copy this folder to scaffold a new skill.
---

Copy this folder, rename it to your skill's name, and replace this file's
`name`, `description`, and instructions.

## Optional bundled files

A skill only needs `SKILL.md`. Add these folders when useful, delete them
when not:

- `scripts/example.py`: deterministic helper code Claude runs instead of
  writing from scratch (e.g. a data conversion, an API call).
- `references/example.md`: longer reference material Claude reads only
  when needed, so it doesn't bloat every prompt.
- `assets/example.txt`: templates or files Claude copies into its output
  rather than reads into context.

## Learn more

- [AgentSkills spec](https://agentskills.io/specification)
- [Anthropic's skills repo](https://github.com/anthropics/skills) (real examples)
- [Agent Skills docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
