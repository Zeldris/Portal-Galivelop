# Reddit: workflow-010-reddit

The subreddit, the day its rules were read and what they say about self-promotion are in `sheet.md`. The title is
300 characters at most. Give something to the community before promoting.

## en

**Title:** Galivelop-workflow 0.10 "Stable": a release of fixes only, and why it matters for GalivelopCode

Image: media/card.webp

Galivelop-workflow is the way I work with AI coding agents, packaged so any project can use it: plan, tasks, handover notes, review and checks the agent can't skip. Version 0.10 "Stable" is out today. It adds no features. It's fixes and reviews only.

**What changed in 0.10**

- **Security.** The installer never writes or deletes through links. `.gitignore` ignores secrets. The hooks that stop dangerous commands now also catch abbreviations and substitutions. The guard before the protected branch covers more routes, and if it can't read something, it blocks.
- **CI.** Actions are pinned to an exact version, permissions are read-only and no step gets a token. The protected branch name and the metrics ledger path are validated.
- **Private data.** More of it is caught before a push: session links, local paths and private IP addresses. Tags and branch names are checked too.
- **Configurable values.** Time limits, lists and warnings are now keys in the configuration file, explained in its guide. A script that hangs now blocks instead of letting things through.
- **Documentation.** A full review recorded 49 findings. The 12 mechanical ones are fixed, the rest are noted as pending.
- 4189 automated tests.

**If you're updating**

- The maps skill moves its folder from `docs/mapas` to `docs/maps`. If your project already has maps, rename it with `git mv`.
- A metrics ledger with an absolute path or `..` no longer validates. Move it inside the repository and set its path in the configuration.

Next is 1.0, with the Management Center. Before I call the workflow mature, it has to run for at least four weeks on three projects built with different technologies.

- Page: https://zeldris.github.io/Portal-Galivelop/proyectos/galivelop-workflow
- Release: https://github.com/Zeldris/Galivelop-workflow/releases/tag/v0.10.0
- Code: https://github.com/Zeldris/Galivelop-workflow

**GalivelopCode, the product built on top of it**

GalivelopCode (Galivelop Developer) connects this workflow to AI agents that run on your own computer. What defines it isn't that the AI is local. It's the process around the model:

- The workflow sets the work: what comes next and within what limits.
- The agent does it in a separate working copy. The good version stays untouched.
- The checks run and the change gets reviewed before it goes in. You give the final say.
- What the agent must not touch is blocked by the system, not by politely asking the model.
- It tests models on your hardware and picks the one that does best in each role.

Whatever a machine can check, a machine checks, the same way every time. The model is only left the part that needs judgement, in one small piece at a time. What I'm seeing is that a small model working like this does better than a big one without a method. I haven't published a measurement of that yet.

Running locally comes as a consequence: no mandatory cloud and no per-use bill. The first version is being tested on a Steam Deck. It's private and in development, with no prices. If your case fits, write to me.

https://zeldris.github.io/Portal-Galivelop/productos/galivelop-developer

A question for you: when an AI agent works on your code, what do you enforce with checks, and what do you still leave to the prompt?
