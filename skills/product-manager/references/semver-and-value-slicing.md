# Vertical Value Slicing, Scope Discipline & SemVer Release Governance

Use this reference during **Phase 3 (Value Slicing, SemVer & Artifacts)** and **Release & SemVer Planning** to deliver short, effective end-customer value increments with strict Semantic Versioning (`SemVer 2.0.0`) and release maturity discipline.

---

## 1. Vertical Value Slicing (Short, Effective Deliveries)

Never slice a product into horizontal technical layers (e.g., "Slice 1: Database", "Slice 2: API", "Slice 3: UI") that deliver zero standalone value to the customer.

### Slicing Rules
1. **End-to-End Customer Value:** Every slice must be a thin, working vertical cut that lets a real user complete a meaningful job-to-be-done.
2. **Short Feedback Loops:** Target slices small enough to ship, measure, and learn quickly (days to 1–2 weeks max).
3. **4-Bucket Scope Discipline:** For every slice, explicitly separate:
   - **In-Scope (This Slice):** Minimum set of behaviors, rules (`BR-XX`), and UI/API needed to deliver the slice's core value.
   - **Next Slice (Deferred):** Valuable enhancements intentionally postponed to the next increment.
   - **Fog-of-War (Open Decisions):** In-scope unknowns marked *"Not yet specified"* that must be resolved before engineering starts.
   - **Explicit Non-Goals (Out of Scope):** Features permanently or explicitly excluded from this initiative.
4. **Rigorous Task Breakdown:** Break each slice into **INVEST** tasks (Independent, Negotiable, Valuable, Estimable, Small, Testable), each with:
   - Stable ID (`T-01`, `US-01`), clear owner/role, and explicit dependencies.
   - Testable Acceptance Criteria (`Given / When / Then`) linked to `BR-XX` / `EC-XX`.
   - Concrete **Definition of Done (DoD)** (tests, telemetry/metrics, docs, rollback readiness).

---

## 2. Semantic Versioning (`MAJOR.MINOR.PATCH`) & Release Lifecycle

Every product increment, milestone, and release **MUST** carry an explicit SemVer version (`X.Y.Z`, where `X`, `Y`, `Z` are non-negative integers incremented sequentially as needed) and a clear maturity stage.

### A. Version Anatomy & Increment Rules

| Pattern | Name | When to Use & Increment Rules | Examples |
|---|---|---|---|
| **`0.X.0`** | **Pre-1.0 Minor** | Initial product development before Official GA (`1.0.0`). Each new functional value slice increments `X` (`0.1.0` → `0.2.0` → `0.3.0`). Breaking changes are permitted while discovering product-market fit. | `0.1.0`, `0.2.0`, `0.3.0` |
| **`0.X.Y`** | **Pre-1.0 Patch** | Bug fixes, stability improvements, or micro-adjustments on top of a `0.X.0` slice without adding new scope. Increments `Y`. | `0.1.1`, `0.2.1`, `0.2.2` |
| **`X.0.0`** | **MAJOR** | **`1.0.0`** marks the **First Official / GA Release** (stable, production-ready, public contract). Subsequent increments (`2.0.0`, `3.0.0`) are **ONLY** for **breaking changes** (incompatible APIs, data schemas, removed features, or breaking UX/workflow shifts). Resets `MINOR` and `PATCH` to `0`. | `1.0.0`, `2.0.0`, `3.0.0` |
| **`X.Y.0`** | **MINOR** | New **backward-compatible** features, capabilities, or vertical value slices after `1.0.0`. Existing user workflows and contracts keep working. Increments `Y` and resets `PATCH` to `0`. | `1.1.0`, `1.2.0`, `2.1.0` |
| **`X.Y.Z`** | **PATCH** | **Backward-compatible** bug fixes, hotfixes, security patches, performance tweaks, or copy/UX micro-fixes. No new features, no breaking changes. Increments `Z`. | `1.0.1`, `1.1.1`, `1.1.2` |

### B. Release Maturity Stages (`alpha` → `beta` → `rc` → Official GA)

Use pre-release identifiers (`-alpha.N`, `-beta.N`, `-rc.N`, where `N` is an incremental integer starting at `1`) to communicate stability and audience:

| Stage | SemVer Format | Audience | Characteristics & Exit Gate |
|---|---|---|---|
| **Alpha** | `0.1.0-alpha.1`, `1.0.0-alpha.1` | Internal team / closed dogfooding | **Unstable / Incomplete.** Validates core hypothesis, architecture, and primary flow. Breaking changes and data resets are expected. *Exit:* core happy path works end-to-end. |
| **Beta** | `0.1.0-beta.1`, `1.0.0-beta.1` | Early adopters / pilot customers | **Feature-complete for the target slice.** Focus on real-world validation, edge cases, usability, and bug fixes. No new scope creep; breaking changes minimized. *Exit:* KPIs/usability validated, zero P0/P1 blockers. |
| **RC** *(optional)* | `1.0.0-rc.1`, `2.0.0-rc.1` | Staging / final QA / canary | **Release Candidate (code freeze).** Identical to Official GA unless a critical defect requires `-rc.2`. |
| **Official / GA** | `1.0.0`, `1.1.0`, `2.0.0` | All end customers (General Availability) | **Stable & Supported.** Full QA pass, monitoring/guardrails active, rollback plan verified, release notes & user docs published. |

### C. Quick Decision Flow

```
Is the product already officially launched (>= 1.0.0)?
  ├─ NO (Initial build, 0.x.y)
  │   ├─ First Official GA launch ready? ──────→ 1.0.0 (or 1.0.0-beta.1 → 1.0.0)
  │   ├─ New functional value slice? ──────────→ 0.(X+1).0 (start with -alpha.1 / -beta.1 if staged)
  │   └─ Bug fix / polish on current slice? ───→ 0.X.(Y+1)
  │
  └─ YES (Post-1.0, X.Y.Z)
      ├─ Breaking change (API/UX/data)? ───────→ (X+1).0.0 (use -alpha.1 / -beta.1 for migration testing)
      ├─ New backward-compatible feature? ─────→ X.(Y+1).0 (use -beta.1 if early-adopter rollout)
      └─ Backward-compatible bug fix/hotfix? ──→ X.Y.(Z+1)
```
