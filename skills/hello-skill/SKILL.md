---
name: hello-skill
description: Flips a coin. A trivial demo skill used to prove that this repo's skills/ folder follows the AgentSkills spec and installs correctly. Use when asked to flip a coin, or to test that skill installation works.
---

To flip a coin, run a command that picks randomly between heads and tails:

```bash
[ $((RANDOM % 2)) -eq 0 ] && echo heads || echo tails
```

Report the result to the user.
