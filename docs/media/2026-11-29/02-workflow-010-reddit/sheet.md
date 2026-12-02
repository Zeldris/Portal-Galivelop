# Sheet: workflow-010-reddit (2026-11-29)

The source of everything published for this piece. What is not here, with its source, does not go out in the channels.
Piece folder: `docs/media/2026-11-29/02-workflow-010-reddit/`.

Languages: en

## Channels

- reddit

## What is told

- **In one sentence (for who uses it):** Galivelop-workflow 0.10 «Stable» is out, a release of fixes and reviews only, and GalivelopCode is the product built on it: what defines it is the deterministic process around the model, not the size of the model.
- **In one sentence (technical):** The 0.10.0 changes (security, CI pinned, anonymization, configurable values, documentation review, two upgrade notes) plus the LinkedIn piece of the same day (`docs/media/2026-11-29/01-galivelopcode/`) told in English for Reddit.
- **Status:** 0.10.0 released on 2026-11-29 (tag `v0.10.0`); GalivelopCode in development, its page published on `main`.

## Verified facts

The GalivelopCode facts are those of `docs/media/2026-11-29/01-galivelopcode/sheet.md`. Added for this piece:

| Fact | Source |
|---|---|
| 0.10.0 «Stable», 2026-11-29: fixes and reviews only | `src/data/proyectos/galivelop-workflow.json` (`apartados[7].items[0]`), workflow `CHANGELOG.md` `[0.10.0]` |
| Security: the applier neither writes nor deletes through links, `.gitignore` ignores secrets, dangerous-command hooks read abbreviations and substitutions, the pull-request guard covers more routes and fails closed on anything unreadable | same, `detalle[1]` |
| CI uses actions pinned to an exact version, read-only permissions and no tokens in its steps; protected branch name and metrics ledger path are validated | same, `detalle[2]` |
| Anonymization: more private data caught before pushing (sessions, paths, private IP addresses), local list required depending on the destination, tags and branch names checked too | same, `detalle[3]` |
| Time limits, lists and warnings become configuration keys; a hung script now blocks instead of letting things through | same, `detalle[4]` |
| Documentation reviewed: 49 findings recorded, the 12 mechanical ones applied, the rest noted as pending | same, `detalle[5]` |
| Upgrade notes: maps folder `docs/mapas` → `docs/maps` (`git mv`); a metrics ledger with an absolute path or `..` no longer validates | same, `detalle[0]`, `detalle[6]` |
| 4189 automated tests | `src/data/proyectos/galivelop-workflow.json` (`cifras`) |
| Next is 1.0 with the Management Center; to count as mature it must run at least four weeks on three projects built with different technologies | same (`fase`, `decisiones[4]`) |
| GalivelopCode is the alias of Galivelop Developer, Álvaro's private product born from Galivelop-workflow | `docs/adr/0005-galivelopcode-unico-producto.md`, `src/data/productos/galivelop-developer.json` (`alias`) |
| How it works: the workflow sets the work, a local agent does it in a separate working copy, checks and review before merging, you give the final say | `src/data/productos/galivelop-developer.json` (`pasos`) |
| What the agent must not touch is blocked by the system, not by asking the model; models picked per role by testing on your hardware | same (`garantias`) |
| What can be checked is checked by a machine, the same every time; the AI is left what needs judgement | `src/data/diario/railes-no-solo-instrucciones.json` |
| Tested on a Steam Deck; no mandatory cloud, no pay-per-use; in development, write to Álvaro | same product file (`requisitos`, `entrada`, `estadoTexto`, `contacto`) |
| «A small model with a method does better than a big one without»: told as what Álvaro sees, with no published measurement | decision in the conversation (2026-11-29), see `01-galivelopcode/sheet.md` |
| Links: page `/proyectos/galivelop-workflow`, code and release `v0.10.0` on GitHub, product page `/productos/galivelop-developer` | `src/data/proyectos/galivelop-workflow.json` (`enlaces`), `src/App.tsx` |

## Reddit

- **Subreddit:** r/u_Alvaro-Garcia-Grana
- **Rules read:** 2026-11-14
- **Self-promotion:** it is the user's own profile, so there is no subreddit self-promotion rule; the post tells what changed and asks for feedback.

### Rules of r/u_Alvaro-Garcia-Grana

Own profile of u/Alvaro-Garcia-Grana. The user said on 2026-11-14 that the Reddit posts of the portal always go to their own profile («En el mío, siempre en el mío u/Alvaro-Garcia-Grana»). A profile has no subreddit rules of its own; only Reddit's site-wide rules apply, which were not pasted here. Source: `docs/media/2026-11-14/04-novedades-reddit/sheet.md`.

## Images

| Image | Alt text | Channels |
|---|---|---|
| `media/card.webp` | en: GalivelopCode card. Left, a big model on its own gets the whole task, plans, changes and reviews itself in a tangle, and mistakes show at the end. Right, a small model on rails gets the task in pieces; the machine decides what may be touched, what gets checked, when work is saved and that nothing red gets pushed; each piece passes a gate or goes back to redo. Headline: not the size of the model, what surrounds it. | reddit |

## Internal use

- The person's request (2026-11-29): once the portal update is published, a Reddit post in English about the improvements of the new workflow version and GalivelopCode. The card is the English version of `01-galivelopcode/media/source/card.html`.

## Published

| Channel | Language | Date | Link |
|---|---|---|---|
| reddit | en | 2026-11-29 | (sin enlace apuntado) |
