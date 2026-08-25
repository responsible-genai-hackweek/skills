# Responsible GenAI Hackweek Skills

This repo is a collection of skills for AI agents, built for the [responsible-genai-hackweek](https://github.com/responsible-genai-hackweek/responsible-genai-hackweek). Skills follow the [AgentSkills spec](https://agentskills.io/specification): each skill is a folder with a `SKILL.md` file describing what it does and when an agent should use it.

See the [list of skills](list.md) in this repo.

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

## How this site is built

This site is built with the [MyST Engine](https://mystmd.org/).
The source is in `docs/`, configured via `docs/myst.yml`, and it uses a small plugin ([`docs/plugins/skills-listing.mjs`](plugins/skills-listing.mjs)) to auto-generate the [skills list](list.md) from the `skills/` folder.

To preview it locally, run `nox -s docs:live`.
It's deployed to GitHub Pages on push to `main` via [`.github/workflows/deploy.yml`](https://github.com/responsible-genai-hackweek/skills/blob/main/.github/workflows/deploy.yml).
