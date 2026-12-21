# NightProof

**Live Morning Report (The Handover):** https://nightproof-delta.vercel.app  
**Demo Video (1:58):** https://youtu.be/6H967VthhMY  
**SonarQube Cloud (Quality Gate Passed):** https://sonarcloud.io/project/overview?id=yohunshadow_nightproof

**Crash-safe overnight dependency upgrade & mutation-proof multi-agent crew** — built with **Sonar Tirion**, **Future AGI Omega 1.8.3**, and **SonarQube Cloud** for the WeMakeDevs Night Shift Hackathon.

> Every engineering team hates Dependabot PR spam that nobody trusts enough to merge. **NightProof** upgrades outdated/vulnerable dependencies one by one while you sleep, **proves** with deterministic mutation testing that your test suite actually catches regressions, hands breaking changes and weak tests to **Tirion**, gates every branch on **SonarQube Cloud**, and hands you **The Handover** in the morning — honestly reporting every crash, refusal, and rollback.

---

## Architecture (Omega -> Tirion -> SonarQube Loop)

```
                 ┌───────────────────────────────────────────┐
                 │      Omega 1.8.3 AgentWorkflowRunner      │
                 │   defineWorkflow + atomic checkpoints     │
                 │   + SHA-256 hash-chained events.jsonl     │
                 └─────────────────────┬─────────────────────┘
                                       │
       ┌───────────────────────────────┼───────────────────────────────┐
       ▼                               ▼                               ▼
┌─────────────┐               ┌──────────────────┐            ┌──────────────────┐
│ ScoutAgent  │──────────────▶│ MutationProver   │───────────▶│ TirionFixerAgent │
│ npm outdated│               │ Deterministic    │  weak test │ Omega Subagent   │
│ npm audit   │               │ AST/op mutants   │  or break  │ -> tirion-worker │
│ Sonar Cloud │               │ Honest Refusal!  │───────────▶│ -> tirion -p     │
└─────────────┘               └──────────────────┘            └────────┬─────────┘
                                                                       │
                              ┌──────────────────┐                     ▼
                              │ The Handover     │            ┌──────────────────┐
                              │ (Morning Report) │◀───────────│ GatekeeperAgent  │
                              │ 100% from ledger │            │ Tests + Mutation │
                              │ 0 LLM numbers    │            │ + SonarQube Gate │
                              └──────────────────┘            │ -> Draft PR / RB │
                                                              └──────────────────┘
```

### 5 Distinct Agent Roles
1. **`ScoutAgent`** (`src/agents/scout-agent.ts`): Scans `npm outdated`, `npm audit`, and live **SonarQube Cloud API** (`/api/qualitygates/project_status`, `/api/issues/search`) to prioritize upgrade candidates.
2. **`MutationProverAgent`** (`src/agents/mutation-agent.ts`): Mutates affected source files (comparison, arithmetic, boolean, logical flips), runs real tests, and restores source atomically. If mutation kill rate < threshold (default `70%`), delegates test authoring to **Tirion**; if still weak, **honestly refuses** the upgrade and adds it to *Needs You*.
3. **`TirionFixerAgent`** (`src/agents/fixer-agent.ts`): Applies the upgrade; if tests break, bridges Omega's `CommandSubagentRunner` + `LocalSandbox` (`src/tirion/tirion-bridge.ts` -> `scripts/tirion-worker.sh`) to `tirion --prompt ... --format result-json` with the exact error trace and open SonarQube issues.
4. **`GatekeeperAgent`** (`src/agents/gatekeeper-agent.ts`): Re-verifies unit tests, mutation proof, and SonarQube Cloud Quality Gate. Opens an idempotent git branch + structured Draft PR payload **only** when every gate passes; otherwise rolls back cleanly.
5. **`HandoverReporter`** (`src/report/`): Deterministically compiles **The Handover** purely from `runs/<shift-id>/events.jsonl` and `state.json`.

---

## Honesty Guarantee

**Zero LLM-fabricated numbers.** Every figure in `report/index.html`, `report/morning-digest.md`, `report/voice-briefing.txt`, and `report/crash-comic.svg` is computed deterministically in TypeScript from the SHA-256 hash-chained `runs/<shift-id>/events.jsonl` ledger and atomic `state.json`. If a single byte of the log is tampered with, `HashLedger.verifyChain()` flags the exact broken sequence number and drops the Trust Meter.

---

## Quick Start

```bash
# 1. Install dependencies (Node >= 22.18)
npm install

# 2. Run unit tests + V8 LCOV coverage (80%+ coverage for SonarQube Cloud)
npm run test:coverage

# 3. Run an overnight shift on any Node.js target repo
export GEMINI_API_KEY="your-key"
export SONAR_PROJECT_KEY="yohunshadow_nightproof"   # optional for live SonarQube gate
npm run shift -- --target /workspace/nightproof-target --shift-id shift-001

# 4. Run a 6+ hour unattended overnight patrol
npm run shift -- --target /workspace/nightproof-target --shift-id overnight-001 --duration-hours 6.2

# 5. Generate The Handover Morning Report
npm run report -- --shift-id shift-001
```

---

## Pull-The-Plug Crash Recovery Test

Kill the worker with `kill -9` mid-shift and restart with `--resume`:

```bash
# Terminal 1: start shift with step delay
node --import tsx src/cli/shift.ts --target /workspace/nightproof-target --shift-id plug-test --step-delay-ms 1500

# Terminal 2: kill -9 the exact worker PID recorded in runs/plug-test/state.json
kill -9 $(node -p "JSON.parse(require('fs').readFileSync('runs/plug-test/state.json','utf8')).lastPid")

# Resume cleanly — logs shift.crash_detected + shift.resumed and skips all completed steps (0 duplicates)
node --import tsx src/cli/shift.ts --target /workspace/nightproof-target --shift-id plug-test --resume
```

---

## Built With
- **Sonar Tirion** (`v0.5.0.983`) — primary coding agent used to build NightProof (see [`docs/tirion-build-log.md`](docs/tirion-build-log.md)) and runtime remediation worker.
- **Future AGI Omega** (`@future-agi/omega-core`, `-sdk`, `-memory` `v1.8.3`) — durable workflow orchestration, checkpointing, and sandboxed CLI subagent execution.
- **SonarQube Cloud** — Quality Gate enforcement on `main` and live issue/gate API integration.
- **Google Gemini** (`gemini-3.5-flash-lite`) — LLM backend for Tirion and Omega.

## License
MIT — see [`LICENSE`](LICENSE).
