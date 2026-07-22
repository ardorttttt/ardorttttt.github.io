# AGENTS.md

## Project goal

Build a clear, professional, responsive personal website while helping the owner learn Node.js, npm, JavaScript, and Git.

The owner is learning. Do not merely make changes: explain the important concepts behind them.

## Technical scope

- Use Vite with vanilla HTML, CSS, and JavaScript.
- Do not migrate to React, Vue, Next.js, or another framework unless explicitly requested.
- Prefer browser APIs and Node.js built-ins over third-party packages.
- Do not add or upgrade dependencies without first explaining why they are needed.
- Keep editable personal content separate from rendering logic, preferably in `src/content.js`.
- Keep the first version static. Do not add a backend, database, authentication, or payment functionality.
- Preserve responsive design and basic accessibility.

## Required workflow

Before editing:

1. Read this file and `package.json`.
2. Run or inspect `git status`.
3. Identify any existing uncommitted changes.
4. Do not overwrite unrelated user changes.
5. State a short plan for non-trivial work.

After editing:

1. Run `npm run check:content` if that script exists.
2. Run `npm run build`.
3. Report whether each command passed.
4. Summarize the files changed and why.
5. Point out the most important parts of the diff for the owner to review.
6. Explain at least one relevant Node.js, JavaScript, npm, or Git concept.

## Git rules

- Do not run `git commit`, `git push`, `git reset --hard`, `git clean`, force push, merge, rebase, or delete a branch unless explicitly requested.
- Do not rewrite Git history.
- Keep changes small and focused on the requested task.
- Do not modify files unrelated to the task.
- Suggest a concise commit message after the work is verified.
- If the working tree is not clean, preserve the owner's existing changes and distinguish them from your changes.

## Content rules

- Never invent education, employment, project results, awards, dates, grades, skills, or contact information.
- Use explicit TODO placeholders when information is missing.
- Do not publish private information.
- Treat every file under `public/` as publicly accessible.
- Do not add remote images, tracking, analytics, or third-party embeds without permission.

## Security rules

- Never place secrets, API keys, passwords, tokens, private keys, or credentials in frontend code.
- Never commit `.env` files or secret values.
- Do not claim that a frontend environment variable is secret.
- Do not create a real data-submitting contact form unless the owner explicitly chooses and understands the service.
- Prefer a `mailto:` link for the first version.

## Code quality

- Use semantic HTML and clear heading order.
- Ensure interactive elements are keyboard accessible.
- Respect `prefers-reduced-motion` for non-essential animation.
- Avoid unnecessary abstractions.
- Prefer readable names over clever code.
- Keep functions small and explain non-obvious logic.
- Do not suppress errors merely to make the build pass.

## Communication style

When completing a task, use this structure:

1. What changed
2. Files changed
3. Commands run and results
4. What the owner should review
5. Concept learned
6. Suggested commit message
