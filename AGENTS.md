# Before changing this site

This repository is public, including this branch and anything you push before it goes live. Do not add private plans, unreleased prices, investor terms, customer details or keys.

## At the start of every task

1. Get the latest version of this branch.
2. Get the latest version of the private repository `rsakthik/swarm-requirements`, the source of truth for the product. Clone it next to this repository if there is no local copy. If you cannot open it, stop and tell the founder.
3. Read its `AGENTS.md`, `decisions.md`, and the rows for the website and onboarding in `parts.md`. Tell the founder which decisions affect the task. If the task conflicts with one, stop and ask.

## While working

- Work on a new branch and open a pull request into `main`.
- Run `npm run check` and `npm run build` before the pull request.
- Do not publish to `gh-pages` until the founder says so.
- When the founder makes a product decision during the task, record it in `swarm-requirements` by following its `AGENTS.md`.
- When the change is done, update this part's row in `parts.md` there, following the same rules.

## Where things are

- Branch `main` (this one): the editable site. Make every change here.
- Branch `gh-pages`: the published output that visitors see. Never edit it by hand.
- `src/config/siteContent.ts`: the main page's text.
- `public/onboarding/`: the customer demo, including its voice recordings. It is not linked from the main page on purpose; keep it that way.
- `public/AGENTS.md`, `public/CLAUDE.md`, `public/README.md`: notes copied to `gh-pages` when publishing.

See `README.md` for how to build and publish.
