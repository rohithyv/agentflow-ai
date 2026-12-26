# AgentFlow AI security policy

## Reporting a vulnerability

[**Report a vulnerability privately on GitHub**](https://github.com/rohithyv/agentflow-ai/security/advisories/new)

Sign in to GitHub to send a private report to the maintainers. Keep vulnerability details, including screenshots, logs, and affected code, out of public issues and pull requests.

Include these details in your private report where relevant.

- The affected release, commit, or deployment URL and the date you observed the issue.
- The browser, operating system, and mode you used (Sample demo or Live AI).
- What happened, what you expected, and who or what could be affected.
- Minimal steps to reproduce using synthetic data. Remove credentials, personal information, and proprietary code from any attachments.

Please coordinate disclosure with the maintainer before publishing technical details. If you exposed a real credential, revoke or rotate it promptly.

## What to report

Report unexpected disclosure of submitted code, execution of untrusted content, or a way to download a proposed Python fix without approval. The analysis report is intentionally available separately.

For an incorrect suggestion or missed syntax error with no security impact, follow the [bug reporting guide](CONTRIBUTING.md#report-a-bug).

## Active GitHub protections

These checks cover the AgentFlow AI repository. They do not scan Python snippets you paste into the dashboard.

- **Dependabot** alerts maintainers to known vulnerabilities in dependencies and opens security update pull requests when a fix is available. Separately, [weekly version checks](.github/dependabot.yml) run every Monday for npm packages and GitHub Actions. The schedule excludes major `@types/node` upgrades to keep the declarations aligned with Node.js 24.
- **CodeQL** analyzes JavaScript, TypeScript, and GitHub Actions workflows for potential vulnerabilities. GitHub runs the default query suite on pushes to `main`, on eligible pull requests, and weekly. [View CodeQL runs](https://github.com/rohithyv/agentflow-ai/actions/workflows/github-code-scanning/codeql).
- **Secret scanning** checks repository history for supported credential patterns and alerts maintainers to potential exposures.
- **Push protection** can block a push that contains a supported secret. If GitHub blocks your push, remove the secret from every affected commit before retrying.

## Reviewing code safely

- **Protect sensitive input.** Live AI downloads model assets and runs inference in the browser. Use sanitized snippets and inspect reports before sharing them. Agent responses can repeat parts of your input.
- **Treat generated code as untrusted.** AgentFlow parses Python without executing it. A successful syntax check and an agent review do not establish that code is safe to run. Inspect the full proposed file before approving a download.
