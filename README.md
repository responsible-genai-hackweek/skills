# Responsible GenAI Hackweek Skills

A collection of skills for AI agents, built for the [Responsible GenAI Hackweek](https://github.com/responsible-genai-hackweek/responsible-genai-hackweek). Skills follow the [AgentSkills spec](https://agentskills.io/specification): each skill is a folder with a `SKILL.md` file describing what it does and when an agent should use it.

## Where skills are located

The [`skills/`](skills/) folder has all the skills in this repo.

## Install a skill

Install skills from this repo with [`skills`](https://www.npmjs.com/package/skills):

```sh
npx skills add responsible-genai-hackweek/skills
```

Pass `--skill <name>` to install a single skill instead of all of them, for example `--skill hello-skill`.

## Add your own

See [CONTRIBUTING.md](CONTRIBUTING.md).
