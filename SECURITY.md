# AgentFlow AI security policy

## Reporting a vulnerability

**Keep vulnerability details out of public issues and pull requests.** This includes reproduction steps, screenshots, logs, and affected code.

If GitHub offers **Report a vulnerability** on the [Security page](https://github.com/rohithyv/agentflow-ai/security), use that private form. Otherwise, [request a private reporting channel](https://github.com/rohithyv/agentflow-ai/issues/new?title=Private%20security%20contact%20request). The request is public. Use only the following message and wait for the repository maintainer to confirm a private channel.

> I would like to report a security concern privately. How should I contact the maintainer?

Once you have a private channel, include the following where relevant.

- The affected release, commit, or deployment URL and the date you observed the issue.
- The browser, operating system, and mode you used (Sample demo or Live AI).
- What happened, what you expected, and who or what could be affected.
- Minimal steps to reproduce using synthetic data. Remove credentials, personal information, and proprietary code from any attachments.

Please coordinate disclosure with the maintainer before publishing technical details. If you exposed a real credential, revoke or rotate it promptly.

## What to report

Report unexpected disclosure of submitted code, execution of untrusted content, or a way to download a proposed Python fix without approval. The analysis report is intentionally available separately.

For an incorrect suggestion or missed syntax error with no security impact, follow the [bug reporting guide](CONTRIBUTING.md#report-a-bug).

## Reviewing code safely

- **Protect sensitive input.** Live AI downloads model assets and runs inference in the browser. Use sanitized snippets and inspect reports before sharing them. Agent responses can repeat parts of your input.
- **Treat generated code as untrusted.** AgentFlow parses Python without executing it. A successful syntax check and an agent review do not establish that code is safe to run. Inspect the full proposed file before approving a download.
