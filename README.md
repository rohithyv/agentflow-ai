# AgentFlow AI

[![CI](https://github.com/rohithyv/agentflow-ai/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/rohithyv/agentflow-ai/actions/workflows/ci.yml)
[![CodeQL security scan](https://github.com/rohithyv/agentflow-ai/actions/workflows/github-code-scanning/codeql/badge.svg?branch=main)](https://github.com/rohithyv/agentflow-ai/actions/workflows/github-code-scanning/codeql)
[![Latest release](https://img.shields.io/github/v/release/rohithyv/agentflow-ai?style=flat&label=release&color=6741D9)](https://github.com/rohithyv/agentflow-ai/releases/latest)
[![MIT License](https://img.shields.io/badge/License-MIT-087F71?style=flat)](LICENSE)
[![Live demo on Vercel](https://img.shields.io/badge/Live_demo-Vercel-6741D9?style=flat&logo=vercel&logoColor=white)](https://agentflow-ai-jet-psi.vercel.app/)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5941A9?style=flat&logo=vite&logoColor=FFD62E)
![WebLLM with WebGPU](https://img.shields.io/badge/WebLLM-WebGPU-087F71?style=flat)

**Python code review and repair in your browser** · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md)

Paste a short Python snippet, inspect the four agents’ findings, and compare the proposed fix with the original. Download the analysis report or approve the patch to save a Python file. AgentFlow never executes submitted or generated Python.

> **[What’s new in v1.1.0](https://github.com/rohithyv/agentflow-ai/releases/tag/v1.1.0)**
>
> Regression tests now verify the exact edits in all three sample repairs. This release also adds CodeQL scans and Dependabot security updates, and upgrades the build tools to TypeScript 7 and Vite 8.

![AgentFlow AI sample dashboard showing four agents reviewing an empty-list bug and a side-by-side Python fix](dashboard.jpg)

## Try it

- **Sample demo** offers three preset reviews with real syntax checks. No model download is needed.
- **Live AI** loads Qwen2.5-Coder 0.5B (4-bit) through WebLLM on the first run. Use a WebGPU-capable browser with roughly 1 GB of GPU memory plus overhead. The initial download needs internet access. Inference runs locally without an API key.

### Developer journey

Imagine reviewing an `add(a, b)` function that subtracts instead of adding. Both expressions pass the syntax check, so the key decision is whether the proposed change matches the function’s intent. The faces illustrate developer confidence in this example, not survey results.

```mermaid
journey
    title From a suspected bug to an approved Python file
    section Submit code
      Paste the function: 2: Developer
      Run Live AI: 3: Developer
    section Investigate
      Follow the agent timeline: 3: Developer
      Spot the wrong operator: 4: Developer
    section Review the fix
      Check the syntax result: 3: Developer
      Compare both versions: 4: Developer
      Confirm the fix adds: 5: Developer
    section Export
      Approve the fix: 5: Developer
      Download corrected.py: 5: Developer
```

### Use case diagram

Choose a sample bug or enter your own Python in Live AI. You can download the analysis report even if the repair fails. Downloading corrected code requires a completed review and your approval.

```mermaid
flowchart LR
    User["Developer"]
    subgraph App["AgentFlow AI"]
        Analyze(["Analyze Python code"])
        Detect(["Identify potential bugs"])
        Repair(["Propose a repair"])
        Validate(["Check Python syntax"])
        Compare(["Compare original and proposed code"])
        Approve(["Approve the reviewed fix"])
        Export(["Download corrected.py"])
        Report(["Download analysis.txt"])
    end

    User --- Analyze
    User --- Compare
    User --- Approve
    User --- Export
    User --- Report
    Analyze -.->|includes| Detect
    Analyze -.->|includes| Repair
    Repair -.->|includes| Validate
    Export -.->|requires| Approve

    classDef actor fill:#0c4a6e,stroke:#7dd3fc,color:#fff
    classDef review fill:#312e81,stroke:#a5b4fc,color:#fff
    classDef approved fill:#065f46,stroke:#6ee7b7,color:#fff
    class User actor
    class Analyze,Detect,Repair,Validate,Compare,Report review
    class Approve,Export approved
```

## What was verified

On the deployed app, Live AI reviewed an `add(a, b)` function whose docstring promised a sum but whose body returned `a - b`.

| Agent | Observed result |
| --- | --- |
| Planner | Identified addition as the behavior to check |
| Tester | Flagged the mismatch between the docstring and subtraction |
| Developer | Preserved the signature and changed the expression to `a + b` |
| Reviewer | Confirmed the operator change matched the intended behavior |

The deployed sample demo also flagged a missing colon, parsed the corrected function, and kept the Python download disabled pending approval. Three unit tests passed, covering all samples, a successful retry, and a failed retry that blocks export. The production build passed.

## Project strengths

This qualitative assessment uses a five-point scale. A 3 indicates a useful capability with significant constraints, a 4 indicates a strength with known gaps, and a 5 would require broader validation. The ratings reflect engineering judgment. No performance benchmarks or user studies were conducted for this chart.

```mermaid
radar-beta
    title AgentFlow AI strengths
    axis fn["Functionality"], sec["Security"], perf["Performance"]
    axis ux["Usability"], maint["Maintainability"]
    curve project["AgentFlow AI"]{4, 4, 3, 4, 4}
    min 0
    max 5
    ticks 5
```

| Area | Rating | Basis |
| --- | ---: | --- |
| Functionality | 4/5 | Four agents review and repair Python. Syntax checks cannot establish that a fix behaves correctly. |
| Security | 4/5 | Python stays in the browser and never executes. Repository scans add protection, but downloaded fixes still need human review. |
| Performance | 3/5 | Samples skip the model download. Live AI needs a first-run download and depends on the device’s GPU. |
| Usability | 4/5 | Preset bugs and side-by-side comparisons make reviews easy to follow. Keyboard navigation still needs verification. |
| Maintainability | 4/5 | Typed workflow state and CI tests cover repair retries. More parser edge cases remain on the roadmap. |

## Development timeline

Both [v1.0.0](https://github.com/rohithyv/agentflow-ai/releases/tag/v1.0.0) and [v1.1.0](https://github.com/rohithyv/agentflow-ai/releases/tag/v1.1.0) shipped on December 26, 2026. The timeline groups milestones by development phase. See the [changelog](CHANGELOG.md) for details.

```mermaid
timeline
    title AgentFlow AI milestones
    Browser prototype : Four agents review Python
                      : WebLLM runs locally via WebGPU
    Delivery automation : Vercel deploys from main
                        : GitHub Actions tests and builds each change
    v1.0.0 : First stable release
           : Syntax checks and one repair retry
           : Human approval before export
    Repository security : Private vulnerability reporting
                        : Dependabot security updates
                        : CodeQL scans and a sample repair fix
    v1.1.0 : Security and CI release
           : Regression tests verify exact repairs
           : TypeScript 7 and Vite 8
```

### Commit growth

The [GitHub commit history through `354d6f6`](https://github.com/rohithyv/agentflow-ai/commits/354d6f657ab2345f3ae4d51172574e619ca9957e/) contains **51 commits**. The busiest hour began at 21:00 UTC on December 26, 2026, with 20 commits.

```mermaid
xychart-beta
    title "AgentFlow AI commit growth · Dec 26–27, 2026"
    x-axis "Hour starting in UTC" ["20:00", "21:00", "22:00", "23:00", "00:00", "01:00", "02:00"]
    y-axis "Cumulative commits" 0 --> 60
    line [3, 23, 27, 32, 36, 45, 51]
```

Each point includes all commits reachable from `main` through the indicated hour, grouped by committer timestamp. The count includes documentation, merged branch commits and merge commits. The final hour ends at the snapshot time of 02:51 UTC.

### Git history

This graph follows selected commits on [main](https://github.com/rohithyv/agentflow-ai/commits/main/) from the first browser build through v1.1.0. It shows all five Dependabot merges in that period. Branch labels abbreviate the dependency names, and each node shows its short commit hash.

```mermaid
gitGraph TB:
    commit id: "36d5e53"
    commit id: "135fb2b"
    commit id: "454561e" tag: "v1.0.0"
    commit id: "b686c12"
    branch setup-node
    commit id: "6cf6bdf"
    checkout main
    branch checkout-action
    commit id: "c35133b"
    checkout main
    branch lucide-react
    commit id: "c7be857"
    checkout main
    branch vite
    commit id: "e6b8385"
    checkout main
    merge setup-node id: "4ec733e"
    merge checkout-action id: "b5b3f15"
    merge lucide-react id: "72c4dbd"
    merge vite id: "16d5a81"
    branch typescript
    commit id: "3463f8e"
    checkout main
    merge typescript id: "7e374de"
    commit id: "df9918a"
    commit id: "3567111" tag: "v1.1.0"
```

The first four updates branched from `b686c12`. The [TypeScript upgrade](https://github.com/rohithyv/agentflow-ai/pull/6) branched after the [Vite merge](https://github.com/rohithyv/agentflow-ai/pull/5). The [Node type upgrade](https://github.com/rohithyv/agentflow-ai/pull/4) closed without merging.

### Project Kanban board

This snapshot groups features shipped through [v1.1.0](https://github.com/rohithyv/agentflow-ai/releases/tag/v1.1.0), recurring maintenance, and proposed work. The [Gantt chart](#development-gantt-chart) shows a possible schedule for the roadmap.

```mermaid
kanban
  shipped[Completed features]
    agents[Four-agent Python review]
    inference[Local WebLLM inference and sample demo]
    repair[Syntax checks and one repair retry]
    exportCode[Side-by-side comparison and approval before export]
  ongoing[Ongoing maintenance]
    ci[Run tests and production builds on pushes and pull requests]
    scans[Scan code and workflows with CodeQL]
    updates[Check npm packages and GitHub Actions weekly]
  roadmap[Proposed roadmap]
    syntax[Expand Python syntax test cases]
    fallback[Test sample mode without WebGPU]
    keyboard[Check keyboard navigation across the dashboard]
```

### Roadmap priorities

Start with Python syntax tests because the parser determines whether a repair reaches review. Next, verify that the demo works without WebGPU. Keyboard navigation spans the whole dashboard, so allow more time to check focus order and access to approval and export.

```mermaid
quadrantChart
    title Roadmap priorities
    x-axis Low effort --> High effort
    y-axis Low impact --> High impact
    quadrant-1 Plan next
    quadrant-2 Do first
    quadrant-3 Fit in as time allows
    quadrant-4 Defer
    Python syntax tests: [0.25, 0.82]
    WebGPU fallback tests: [0.32, 0.62]
    Keyboard navigation: [0.74, 0.75]
    Copy report text: [0.24, 0.31]
    Custom report layouts: [0.74, 0.23]
```

Positions reflect estimated user impact and implementation effort. The two report enhancements are ideas for later consideration, outside the [proposed schedule](#development-gantt-chart).

### Development Gantt chart

Both releases shipped on the same day, so the completed phases share a date. Diamonds mark published releases. The January tasks and dates illustrate a possible next iteration and carry no release commitments.

```mermaid
gantt
    title AgentFlow AI · Completed work and proposed roadmap
    dateFormat YYYY-MM-DD
    axisFormat %b %d
    tickInterval 2day
    todayMarker off

    section Launch
    Browser review and repair     :done, app, 2026-12-26, 1d
    CI and Vercel deployment      :done, ci, 2026-12-26, 1d
    v1.0.0 published              :milestone, done, first, 2026-12-26, 0d

    section Security
    CodeQL and Dependabot         :done, scans, 2026-12-26, 1d
    Repair regression tests       :done, tests, 2026-12-26, 1d
    v1.1.0 published              :milestone, done, second, 2026-12-26, 0d

    section Proposed
    Expand syntax test cases      :parser, 2027-01-04, 2d
    Test WebGPU fallback behavior :gpu, after parser, 2d
    Check keyboard navigation     :access, 2027-01-06, 3d
```

## Project mind map

```mermaid
mindmap
  root((AgentFlow AI))
    Core features
      Sample demo and Live AI
      Side by side code review
      One repair retry
      Approval before Python export
      Analysis report
    Agents
      Planner defines the task
      Tester identifies likely bugs
      Developer proposes a fix
      Reviewer assesses the change
    Technology stack
      React and TypeScript
      Vite build
      Lezer Python parser
      WebLLM on WebGPU
    Security
      Static checks without Python execution
      Dependabot updates
      CodeQL scans
      Secret scanning and push protection
    Deployment
      GitHub Actions tests and build
      Automatic deploys from main
      Vercel Hobby static hosting
      Inference in the browser
```

## Language distribution

This snapshot uses the [GitHub Languages API](https://api.github.com/repos/rohithyv/agentflow-ai/languages) for the [source at `207c092`](https://github.com/rohithyv/agentflow-ai/tree/207c092). The legend shows byte counts across 18,885 bytes of source code.

```mermaid
pie showData
    title AgentFlow AI source code by language
    "TypeScript" : 14097
    "CSS" : 4478
    "HTML" : 310
```

## Architecture

Vercel Hobby serves the static Vite build. The React dashboard, agent workflow, and syntax checks run in your browser without a backend or database.

```mermaid
flowchart TD
    UI["React dashboard · Python input"]
    UI -->|Sample demo| Demo["Preset responses"]
    UI -->|Live AI| Live["WebLLM · Qwen2.5-Coder via WebGPU"]
    Demo --> State["TypeScript state machine"]
    Live --> State
    State --> Input["Lezer parses the original code"]
    Input --> Planner --> Tester --> Developer
    Developer --> Check{"Lezer accepts the fix?"}
    Check -->|First failure| Developer
    Check -->|Second failure| Block["Code export blocked"]
    Check -->|Yes| Reviewer
    Reviewer --> Compare["Compare original and proposed code"]
    Compare -->|Human approval| Download["Download Python file"]
    Reviewer -.-> Report["Download analysis report"]
    Block -.-> Report

    classDef agent fill:#312e81,stroke:#a5b4fc,color:#fff
    classDef success fill:#065f46,stroke:#6ee7b7,color:#fff
    classDef blocked fill:#881337,stroke:#fda4af,color:#fff
    class Planner,Tester,Developer,Reviewer agent
    class Download success
    class Block blocked
```

### Component diagram

The React dashboard selects an `Agent` implementation and passes it to `run()`. Both modes use the same workflow and syntax validator. Only Live AI loads WebLLM.

```mermaid
flowchart TB
    UI["React dashboard · main.tsx<br/>Editor, timeline, comparison and export"]

    subgraph Core["workflow.ts"]
        Run["Agent workflow · run()<br/>Planner → Tester → Developer → Reviewer"]
        Syntax["Syntax validator · syntax()"]
        Agent["Agent function<br/>Role + State → Promise&lt;string&gt;"]
        Demo["Sample demo · demo"]
    end

    subgraph Live["live.ts"]
        Adapter["Live agent · load()<br/>Role prompts and repair context"]
    end

    UI -->|Python source and selected agent| Run
    Run -->|State updates| UI
    Run -->|Source and proposed fixes| Syntax
    Syntax --> Parser["@lezer/python · Static parser"]
    Run -->|Calls once per step| Agent
    Agent -.->|Sample mode| Demo
    Agent -.->|Live mode| Adapter
    Adapter -->|Chat completions| Engine["WebLLM · Shared MLCEngine"]
    Engine --> GPU["WebGPU · Local inference"]

    classDef dashboard fill:#0c4a6e,stroke:#7dd3fc,color:#fff
    classDef core fill:#312e81,stroke:#a5b4fc,color:#fff
    classDef runtime fill:#065f46,stroke:#6ee7b7,color:#fff
    class UI dashboard
    class Run,Syntax,Agent core
    class Adapter,Engine,GPU runtime
```

### TypeScript class diagram

AgentFlow represents the four agents as roles of one asynchronous function type. The diagram uses UML notation for the types and functions in [workflow.ts](workflow.ts) and [live.ts](live.ts). A trailing `?` indicates an optional field.

```mermaid
classDiagram
    direction TB
    class Role {
        <<union>>
        Planner
        Tester
        Developer
        Reviewer
    }
    class Agent {
        <<functionType>>
        agent(role, state) Promise~string~
    }
    class State {
        <<type>>
        string source
        string originalIssue
        string code
        Step[] steps
        Role active?
        status running | blocked | complete
    }
    class Step {
        <<type>>
        Role role
        string text
        string issue?
    }
    class Workflow {
        <<module>>
        run(source, agent, update) Promise~State~
        syntax(code) string
    }
    class demo {
        <<function>>
    }
    class Live {
        <<module>>
        load(progress) Promise~Agent~
    }

    Workflow ..> Agent : invokes
    Workflow --> State : updates and returns
    demo ..|> Agent : preset responses
    Live ..> Agent : provides WebLLM implementation
    Agent ..> State : reads
    Agent ..> Role : receives
    State "1" *-- "0..*" Step : records
    Step --> Role : identifies
```

The dashboard passes either `demo` or the function returned by `load()` to `run()`. Each call records a new `Step`, so a repair retry adds a second Developer entry without overwriting the first.

### Python data flow

In Live AI mode, the original snippet stays in browser memory alongside its syntax diagnostics. The arrows show which data each agent reads or produces. The workflow calls the agents in sequence and keeps their findings separate from the source code.

```mermaid
flowchart TD
    Editor["Python editor"] -->|Original snippet| Parse["Lezer input check"]
    Parse --> Source[("Original Python + diagnostics")]

    Source --> P["Planner"]
    Source --> T["Tester"]
    Source --> D["Developer"]
    Source --> R["Reviewer"]

    D -->|Proposed Python| Check{"Lezer syntax check"}
    Check -->|First failure · code and error| D
    Check -->|Passing proposal| R
    Check -->|Second failure| Block["Code export blocked"]

    P -.->|Task| Log["Review timeline"]
    T -.->|Findings| Log
    Check -.->|Syntax results| Log
    R -.->|Assessment| Log
    Log -->|Report download| Report[/"analysis.txt"/]

    R -->|Reviewed proposal| Compare["Original and proposed code"]
    Compare -->|User approves and downloads| File[/"corrected.py"/]

    classDef agent fill:#312e81,stroke:#a5b4fc,color:#fff
    classDef output fill:#065f46,stroke:#6ee7b7,color:#fff
    classDef blocked fill:#881337,stroke:#fda4af,color:#fff
    class P,T,D,R agent
    class Report,File output
    class Block blocked
```

The report includes agent notes and syntax results, even when code export is blocked. The Python download contains the Developer’s proposal unchanged by the Reviewer. Neither path executes Python.

### Agent interaction sequence

In Live AI mode, the TypeScript workflow calls each agent in turn and records its response in the timeline. Each agent receives the original Python and any parser diagnostics. Only the Developer revises a rejected proposal, and only a proposal that passes parsing reaches the Reviewer.

```mermaid
sequenceDiagram
    autonumber
    participant W as Workflow
    participant P as Planner
    participant T as Tester
    participant D as Developer
    participant R as Reviewer

    W->>W: Parse input with Lezer
    W->>P: Identify intended behavior
    P-->>W: Verification task
    W->>T: Inspect the original code
    T-->>W: Potential defect
    W->>D: Request a minimal repair
    D-->>W: Proposed Python
    W->>W: Parse the proposal

    opt First proposal fails parsing
        W->>D: Retry with rejected code and syntax error
        D-->>W: Revised Python
        W->>W: Parse the revision
    end

    alt Proposal passes parsing
        W->>R: Compare original and proposed code
        R-->>W: Assessment of the change
        Note over W,R: The user must approve the fix before downloading Python.
    else Both attempts fail
        Note over W,R: Skip review and block code export. The report remains available.
    end
```

### Activity diagram

The initial syntax check gives the agents context, even when the submitted Python has errors. Each proposed repair must pass the parser before the Reviewer sees it. The user decides whether to export the reviewed code.

```mermaid
flowchart TD
    Submit([Submit a sample or custom Python]) --> Parse[Check input syntax without running Python]
    Parse --> Plan[Planner · Define the task]
    Plan --> Test[Tester · Identify likely defects]
    Test --> Dev[Developer · Propose a fix]
    Dev --> Valid{Does the fix parse?}
    Valid -->|No| Retry{First failed attempt?}
    Retry -->|Yes| Feedback[Return the rejected fix and parser error]
    Feedback -->|Retry once| Dev
    Retry -->|No| Block([Block Python export])
    Valid -->|Yes| Review[Reviewer · Assess the changes]
    Review --> Compare[User compares the original and proposed code]
    Compare --> Approval{User approves the fix?}
    Approval -->|No| Hold([Keep Python download disabled])
    Approval -->|Yes| Enable[Enable Python download]
    Enable -->|User clicks Download| Export([Save corrected.py])

    classDef agent fill:#312e81,stroke:#a5b4fc,color:#fff
    classDef human fill:#0c4a6e,stroke:#7dd3fc,color:#fff
    classDef success fill:#065f46,stroke:#6ee7b7,color:#fff
    classDef blocked fill:#881337,stroke:#fda4af,color:#fff
    class Plan,Test,Dev,Review agent
    class Submit,Compare,Approval human
    class Enable,Export success
    class Block,Hold blocked
```

The analysis report (`analysis.txt`) remains available after a completed review or a failed retry, regardless of approval.

### Workflow states

Each run starts with approval cleared. Only a failed syntax check triggers an automatic retry. A model or agent error ends the run until the user starts another review.

```mermaid
stateDiagram-v2
    [*] --> Ready
    Ready --> Running : Start review

    state Running {
        [*] --> Planning
        Planning --> Testing
        Testing --> Developing
        Developing --> Validating : Proposed fix
        Validating --> Developing : First failure · retry once
        Validating --> Reviewing : Syntax passes
    }

    Running --> Failed : Model or agent error
    Validating --> Blocked : Second failure
    Reviewing --> Complete : Review finished

    state Complete {
        [*] --> Pending
        state "Awaiting human approval" as Pending
        state "Python download enabled" as Approved
        Pending --> Approved : User approves
        Approved --> Pending : User withdraws approval
    }

    Blocked --> Ready : Edit input
    Failed --> Ready : Reset
    Complete --> Ready : Edit input or change mode
```

The analysis report is available in **Complete** and **Blocked**. Only the approved state enables the Python download. Editing the input, switching modes, or starting a new run clears approval.

**Limitations** — The parser can miss invalid Python. A syntax pass does not establish correctness or safety. The small model can misdiagnose bugs. Inspect each change before using it.

## Security

GitHub monitors the AgentFlow AI repository. These checks do not analyze Python snippets pasted into the dashboard.

- **Dependabot** flags known dependency vulnerabilities and opens pull requests for available fixes. It also checks npm packages and GitHub Actions for updates weekly.
- **CodeQL** scans JavaScript, TypeScript, and GitHub Actions workflows for potential vulnerabilities.
- **Secret scanning** alerts maintainers when it detects supported credential patterns in repository history.
- **Push protection** can block pushes containing recognized secrets before they reach the repository.

[Report a vulnerability privately](https://github.com/rohithyv/agentflow-ai/security/advisories/new) or read the [security policy](SECURITY.md) for reporting guidance.

## Run locally

Use Node.js 24. From the project directory, run `npm ci` and `npm run dev`, then open the printed URL. Run `npm test` for workflow tests and `npm run build` to generate the static site in `dist/`.

## Deployment

### Deployment diagram

Vercel Hobby serves the [dashboard](https://agentflow-ai-jet-psi.vercel.app/) over HTTPS. When you run Live AI for the first time, the browser loads WebLLM and downloads the model assets. The four agents share one inference engine on your device.

```mermaid
flowchart TB
    subgraph Remote["Remote hosting"]
        Vercel["Vercel Hobby · Static Vite build"]
        Models["Model asset hosts"]
    end

    subgraph Device["User device"]
        subgraph Browser["Web browser"]
            UI["React dashboard"]
            Workflow["TypeScript workflow · Four agents"]
            Demo["Sample demo · Preset responses"]
            Engine["WebLLM · Qwen2.5-Coder 0.5B"]
            API["WebGPU API"]

            UI <-->|Python input and results| Workflow
            Workflow <-->|Sample demo| Demo
            Workflow <-->|Live AI| Engine
            Engine <-->|Compute commands and results| API
        end
        GPU["Local GPU"]
        API <--> GPU
    end

    Vercel -->|HTML, CSS and JavaScript| UI
    Models -.->|Model weights and WebAssembly| Engine

    classDef host fill:#312e81,stroke:#a5b4fc,color:#fff
    classDef compute fill:#065f46,stroke:#6ee7b7,color:#fff
    class Vercel,Models host
    class Engine,API,GPU compute
```

Python snippets and model responses stay in the browser during review. If WebGPU is unavailable, **Sample demo** still runs the syntax checks without downloading a model.

### CI/CD pipeline

Each push to `main` starts three independent jobs. Vercel publishes the [live demo](https://agentflow-ai-jet-psi.vercel.app/) when its own build succeeds, so production can update while GitHub checks are still running.

```mermaid
flowchart TD
    Push(["Push to main"]) --> CI["GitHub Actions · CI"]
    Push --> Scan["CodeQL"]
    Push --> Deploy["Vercel Hobby"]

    CI --> Install["Node.js 24 · npm ci"]
    Install --> Tests["Run workflow tests"]
    Tests --> Build["Type-check and build with Vite"]
    Build --> Result["CI status"]

    Scan --> JS["JavaScript and TypeScript"]
    Scan --> Actions["GitHub Actions workflows"]
    JS --> Findings["Code scanning results"]
    Actions --> Findings

    Deploy --> Vite["Build static site"]
    Vite -->|Success| Publish["Publish dist/ to production"]
    Vite -->|Failure| Retain["Keep previous deployment"]

    classDef job fill:#312e81,stroke:#a5b4fc,color:#fff
    classDef live fill:#065f46,stroke:#6ee7b7,color:#fff
    class CI,Scan,Deploy job
    class Publish live
```

Pull requests also run [CI](.github/workflows/ci.yml). Eligible pull requests receive a [CodeQL scan](https://github.com/rohithyv/agentflow-ai/actions/workflows/github-code-scanning/codeql) and a Vercel preview. CodeQL also runs weekly.
