# AgentFlow AI changelog

## [v1.1.0](https://github.com/rohithyv/agentflow-ai/releases/tag/v1.1.0) — 2026-12-26

### Security

- Enabled private vulnerability reporting and documented how to [report a security issue](SECURITY.md#reporting-a-vulnerability).
- Added CodeQL scans for JavaScript, TypeScript, and GitHub Actions workflows. The README now displays the latest scan status.
- Enabled Dependabot alerts and security update pull requests. Documented the repository’s existing secret scanning and push protection.
- Resolved a CodeQL warning in the sample demo by targeting the intended Python statements instead of replacing the first newline.

### Dependencies and CI

- Updated TypeScript from 5.9.3 to 7.1.2, Vite from 7.3.8 to 8.4.5, and Lucide React from 0.545.0 to 1.96.0.
- Scheduled weekly npm and GitHub Actions update checks. Kept `@types/node` on 24.x to match the Node.js runtime used in CI.
- Upgraded `actions/checkout` and `actions/setup-node` from v6 to v7. Regression tests now check that each demo produces its intended repair as well as valid syntax.

### Contributing

- Added a contributor guide, code of conduct, bug and feature request forms, and a pull request template.

## [v1.0.0](https://github.com/rohithyv/agentflow-ai/releases/tag/v1.0.0) — 2026-12-26

The first stable release lets you review short Python snippets and inspect proposed repairs entirely in your browser.

### Added

- **Four-agent review.** The timeline shows how the Planner defines the task, the Tester identifies potential defects, the Developer proposes a fix, and the Reviewer assesses the change.
- **Interactive samples.** Explore an empty-list error, a missing colon, and an off-by-one indexing bug using preset reviews and live syntax checks. No model download is required.
- **Local AI inference.** Live AI loads Qwen2.5-Coder 0.5B on demand through WebLLM. The dashboard shows download progress and flags unavailable WebGPU support.
- **Syntax checks and retry.** Lezer parses the original code and each proposed fix. If a proposal fails, the Developer gets one more attempt. A second failure blocks code export.
- **Review and export.** Compare the original and proposed code side by side, download an analysis report, or approve the fix to download a Python file.

### Known limitations

Live AI requires WebGPU and an internet connection for the initial model download. AgentFlow never executes Python. The parser can miss syntax errors, and a proposed fix can still produce incorrect results.
