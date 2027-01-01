# Before changing this site

This repository is public, including this branch and anything you push before it goes live. Do not add private plans, unreleased prices, investor terms, customer details or keys.

Read the product requirements first, in the private repository `rsakthik/swarm-requirements`: start with `AGENTS.md`, then `decisions.md` and the rows for the website and onboarding in `parts.md`. If you cannot open that repository, ask the founder before changing what the site says about the product.

## Where things are

- Branch `main` (this one): the editable site. Make every change here.
- Branch `gh-pages`: the published output that visitors see. Never edit it by hand.
- `src/config/siteContent.ts`: the main page's text.
- `public/onboarding/`: the customer demo, including its voice recordings. It is not linked from the main page on purpose; keep it that way.
- `public/AGENTS.md`, `public/CLAUDE.md`, `public/README.md`: notes copied to `gh-pages` when publishing.

See `README.md` for how to build and publish.
