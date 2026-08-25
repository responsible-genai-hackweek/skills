# Responsible GenAI Hackweek Skills

This repo is a collection of skills for AI agents, built for the [responsible-genai-hackweek](https://github.com/responsible-genai-hackweek/responsible-genai-hackweek). Skills follow the [AgentSkills spec](https://agentskills.io/specification): each skill is a folder with a `SKILL.md` file describing what it does and when an agent should use it.

See the [list of skills](skills.md) in this repo.

## Install a skill

Install skills from this repo with [`skills`](https://www.npmjs.com/package/skills):

```sh
npx skills add responsible-genai-hackweek/skills
```

Pass `--skill <name>` to install a single skill instead of all of them. For example, to install the demo skill:

```sh
npx skills add responsible-genai-hackweek/skills --skill hello-skill
```

## Contribute a skill

See [how to contribute a skill](contributing.md).
