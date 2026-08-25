// Collects skills/*/SKILL.md into {listing} items with a GitHub permalink,
// per myst-listing's extension API (see myst-contrib/myst-listing docs/extending.md).
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Keep in sync with `project.github` in ../myst.yml.
const GITHUB_REPO = "responsible-genai-hackweek/skills";
const skillsDir = resolve(dirname(fileURLToPath(import.meta.url)), "../../skills");

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  return Object.fromEntries(
    [...match[1].matchAll(/^([a-zA-Z0-9_-]+):\s*(.*)$/gm)].map((field) => [field[1], field[2].trim()]),
  );
}

function collectSkills(node) {
  node.items = readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const frontmatter = parseFrontmatter(
        readFileSync(join(skillsDir, entry.name, "SKILL.md"), "utf-8"),
      );
      // name/description are required frontmatter per the AgentSkills spec
      return {
        title: frontmatter.name,
        description: frontmatter.description,
        url: `https://github.com/${GITHUB_REPO}/tree/main/skills/${entry.name}`,
      };
    });
}

const collectSkillsTransform = {
  name: "listing-collect-skills",
  stage: "document",
  plugin: (_opts, utils) => (tree) => {
    for (const node of utils.selectAll("listingPlaceholder", tree)) {
      // "skills" must match the `:source:` option on the {listing} directive
      if (node.source !== "skills") continue;
      collectSkills(node);
    }
  },
};

export default { name: "Skills listing collector", transforms: [collectSkillsTransform] };
