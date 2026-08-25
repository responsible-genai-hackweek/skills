# Contributing a skill

This repo follows the [AgentSkills spec](https://agentskills.io/specification): a skill is a folder containing a `SKILL.md` file with YAML frontmatter (`name` and `description` are required) plus instructions in Markdown.

## Add your skill

1. Create `skills/<your-skill-name>/SKILL.md`. The `name` field must match the folder name.
2. Write a clear `description`: what the skill does and when an agent should use it.
3. Open a pull request.

See [`skills/hello-skill/`](https://github.com/responsible-genai-hackweek/skills/tree/main/skills/hello-skill) for a minimal example, and the [spec](https://agentskills.io/specification) for the full field reference and optional `scripts/`, `references/`, and `assets/` subfolders.
