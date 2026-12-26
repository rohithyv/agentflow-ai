# Contributing to AgentFlow AI

Bug reports, documentation fixes, and code changes are welcome. You can run the sample demo and automated tests without a GPU, model download, or API key.

## Report a bug

Search [existing issues](https://github.com/rohithyv/agentflow-ai/issues) before opening a new one. Include the steps to reproduce, the expected and actual results, and the smallest Python snippet that shows the problem. Remove secrets and private code.

Mention whether you used **Sample demo** or **Live AI**. For WebGPU or model-loading problems, include your browser version, operating system, and the exact error message.

## Run locally

Use Node.js 24 to match CI. [Fork the repository](https://github.com/rohithyv/agentflow-ai/fork), clone your fork, and run these commands from the project directory. Choose a branch name that describes your change.

```sh
git switch -c fix/retry-message
npm ci
npm run dev
```

Open the local URL printed by Vite. Start with **Sample demo → Missing colon** to see the original syntax error, proposed fix, and approval step.

## Make and test a change

| Area | Where to start |
| --- | --- |
| Agent order, samples, syntax checks, and retries | [workflow.ts](workflow.ts) |
| WebLLM loading and agent prompts | [live.ts](live.ts) |
| Dashboard and downloads | [main.tsx](main.tsx) and [style.css](style.css) |
| Workflow regression tests | [workflow.test.ts](workflow.test.ts) |

Keep Python analysis static. Never execute submitted or generated Python. Preserve the single repair retry, block export after a second syntax failure, and require human approval before downloading a fix.

For workflow changes, add a deterministic test that reproduces the behavior using a sample or a stub agent. Run the same checks as GitHub Actions in a second terminal.

```sh
npm test
npm run build
```

For dashboard changes, check that editing the input clears any previous approval. For Live AI changes, test a custom snippet in a WebGPU browser when available and report which checks you ran.

## Open a pull request

Push your branch to your fork and [open a pull request](https://github.com/rohithyv/agentflow-ai/compare) against `main`. Explain the problem, describe the change, and summarize test results and any untested behavior. Link related issues and include a screenshot for visible changes.

GitHub Actions runs the tests and production build on each pull request. Vercel deploys merged changes from `main` automatically.
