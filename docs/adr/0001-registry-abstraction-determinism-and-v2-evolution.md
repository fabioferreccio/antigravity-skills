# ADR-0001: Registry Abstraction, Determinism, and Non-Breaking `v2.x` Evolution

- **Status:** Accepted
- **Date:** 2026-12-19
- **Deciders:** Repository Maintainers
- **Versioning Policy:** Strictly non-breaking minor releases within `v2.x` (`v2.3.0` → `v2.6.0`). No breaking changes and no premature major jump to `v3.0.0`.

---

## 1. Context & Problem Statement

As of `v2.2.0`, the `antigravity-skills` registry (`ferreccio-engineering-suite`) has reached **31 production skills** across **6 thematic suites**, with full multi-client parity (Antigravity, Claude Code, Codex/ChatGPT) and **705/705** passing validation checks (`pnpm run validate`).

While end-to-end engineering coverage is now complete, a critical architectural audit of the registry reveals four structural tensions:

1. **Cognitive-Load Ceiling:** At 31 skills, adding more standalone skills increases trigger-collision risk and human discovery friction faster than it adds value.
2. **Abstraction & Context-Load Asymmetry:** Newer skills (`bug-diagnosis`, `session-handoff`, `issue-triage`, `interactive-tutor`, `docs-architecture`) are ultra-lean (`~70` lines, vendor-agnostic, 5 distinct triggers), whereas older skills (e.g., `frontend-architect` with ~40 triggers and vendor-specific references, or `backend-architect` tightly coupled to NestJS) carry heavier permanent *Context Load* and mix universal engineering with stack-specific details.
3. **Static-Only Routing Evals:** Most skills document evaluation scenarios in Markdown (`tests/eval-suite.md`), but lack standardized, machine-checkable `tests/routing.json` suites enforced in CI to prevent trigger overlap.
4. **Prose vs. Deterministic Scripts:** Mechanical, repeatable tasks (temp handoff generation, secret redaction, `[DEBUG-*]` cleanup checks, internal doc-link verification, git-hotspot collection) still rely on LLM reasoning tokens instead of deterministic `scripts/`.

---

## 2. Decision

We will evolve the registry through **four strictly backward-compatible `v2.x` minor releases**, preserving all existing skill names, CLI commands, and plugin bundle contracts:

### `v2.3.0` — Abstraction, Vendor-Agnostic Core & Context-Load Pruning
- **Agnostic Core + On-Demand Stack/Vendor References (Zero Breaking Changes):** Keep every skill kernel (`SKILL.md`) 100% stack- and vendor-agnostic, moving specific stack/vendor details (e.g., NestJS, `yuno-sdk`, `sdkgen`) into on-demand `references/` so existing capabilities remain available without bloating the core.
- **Context-Pointer Trigger Discipline:** Prune redundant synonym triggers in older skills to **5–7 distinct branch triggers** per skill.
- **Selective Invocation Policy (`disable-model-invocation: true`):** Apply `disable-model-invocation: true` **only** to strictly manual/meta workflows (`skill-creator`, `skill-registry-audit`, `ai-onboarding`, `session-handoff`), keeping all other skills model-invoked across Antigravity, Claude Code, and Codex.
- **Sediment & Anti-Negation Cleanup:** Remove model-default no-op sentences and pair every prohibition (`Never`) with a concrete positive target (`Must`).

### `v2.4.0` — Deterministic Tooling in `scripts/`
- Offload mechanical, zero-reasoning work to portable, skill-relative Node/Shell scripts (each supporting `--help` and covered by `pnpm test`):
  - `session-handoff/scripts/`: Timestamped OS-temp handoff writer with regex secret redaction.
  - `bug-diagnosis/scripts/`: Reusable HITL `KEY=VALUE` reproduction loop template + orphan `[DEBUG-*]` tag checker.
  - `docs-architecture/scripts/`: Internal relative-link resolver and public-export coverage checker.
  - `pr-craftsman` / `software-design-review`: Deterministic `git log` churn-hotspot and untested-surface collector.

### `v2.5.0` — Deterministic Routing Evals & CI Collision Gate
- Standardize `tests/routing.json` across all 31 skills (covering Happy Path, Edge/Adversarial, and False Positive cases naming the expected neighboring skill).
- Add a **100% deterministic `pnpm run test:routing`** gate in CI (zero LLM cost, zero API keys required) to validate `routing.json` schemas, detect trigger/tag collisions across skills, and enforce negative boundaries and `<= 200`-char descriptions.
- Run a full `/skill-registry-audit` (Registry + DEEP on flagship skills) targeting `>= 9.0 / 10` weighted score and `0` P0/P1 findings.

### `v2.6.0` — Long-Term Registry Governance & Healthy Ceiling (Soft Cap)
- Formalize a **Healthy Ceiling Soft-Cap Policy (~30–35 skills)** enforced through the `/skill-creator` Skill Fit Test and PR review (not a hard CI blocker): prefer adding new **modes** or on-demand `references/` to existing skills before introducing a new standalone skill.
- Keep `pnpm run catalog:sync` as the single source of truth for `.agents/catalog.json`, multi-client plugin manifests, and the categorized root `README.md`.

---

## 3. Considered Options & Trade-offs

| Option | Pros | Cons / Why Rejected or Chosen |
|---|---|---|
| **Option A (Chosen): Incremental Non-Breaking `v2.3`–`v2.6` Series** | Zero disruption for `v2.x` consumers; every release is independently shippable and verifiable; respects SemVer strictly. | Requires keeping existing skill names/contracts intact while refactoring internals. |
| **Option B (Rejected): Immediate `v3.0.0` Breaking Overhaul** | Allows aggressive skill renames and bundle restructuring. | Unnecessary churn right after migrating from `v1.x` to `v2.x`; breaks existing user workflows and installs without proportional benefit. |
| **Option C (Rejected): Continued Unbounded Skill Expansion** | Easy to add new skills ad hoc. | Inflates cognitive load, increases trigger collisions, and degrades token efficiency across all clients. |

---

## 4. Consequences & Reversibility

- **Positive:** Lower permanent token burn, faster/more accurate skill routing, deterministic mechanical checks, and zero breaking changes for `v2.x` users.
- **Negative / Risks:** Slightly higher upfront authoring discipline for contributors (must provide `tests/routing.json` and pass the ceiling/orthogonality gate).
- **Mitigation:** Automate scaffolding via `skills/skill-creator/scripts/scaffold-skill.mjs` and enforce checks deterministically via `pnpm run validate`.
- **Reversibility:** **Two-Way Door** — every `v2.x` minor release is additive or internal-only and can be adjusted or reverted independently via standard Git workflows.

---

## 5. Verification Criteria

- `pnpm run validate` passes with `0` warnings and `0` errors on every release.
- `pnpm run catalog:sync` produces clean, deterministic diffs across all client manifests and `README.md`.
- `node skills/skill-registry-audit/scripts/inspect-skill.mjs` passes all guidelines on 100% of skills.
- Zero breaking changes to CLI commands (`install`, `update`, `plugin`, `doctor`) or existing skill identifiers throughout `v2.x`.
