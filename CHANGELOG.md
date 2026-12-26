# AgentFlow AI changelog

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
