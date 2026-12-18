# E2E Failure Triage & Visual Audit Protocol

Use this reference when diagnosing failing E2E tests or auditing implemented UI against design specifications.

---

## 1. E2E Failure Root-Cause Triage

Never assume a failing E2E test is a product bug — or a flaky test — without evidence. Classify every failure into one of **four root causes**:

| Classification | Indicators | Required Evidence | Recommended Action |
|---|---|---|---|
| **Product Bug** | App violates documented spec/contract; reproducible manually or via API | Failing assertion + app log/network payload + spec reference | Open bug report with minimal reproduction & regression test |
| **Intended Feature Change** | Recent commit deliberately changed copy, layout, flow, or API response | `git log` / PR diff showing intentional change | Update E2E test selectors/assertions to match new contract |
| **Test / Selector Fragility** | Element exists and works, but brittle CSS/XPath or timing race failed | DOM snapshot + trace/video showing working UI | Refactor to accessible role/test-id locator + deterministic wait |
| **Environment / Config Drift** | Missing seed data, feature flag mismatch, 502/timeout from staging dep | Network trace, env diff, or health-check failure | Fix environment/fixture setup; do not alter test assertions |

### Commit Attribution Workflow (When Code Changed)
1. Identify the last known green run timestamp or commit SHA.
2. Inspect commits touching affected routes, components, or API handlers (`git log --oneline <good>..HEAD -- <paths>`).
3. Correlate the failing assertion (status code, response field, DOM text) with the exact diff hunk (`file:line`).
4. Report the verdict with **FACT** (exact commit, file, line, log) vs. **INFERENCE** (if staging deploy SHA is unknown, mark `not provided`).

---

## 2. Design-to-Code Visual Audit Protocol

When comparing an implemented screen against a design specification (Figma, design tokens, or style guide):

1. **Scope Lock:** Confirm viewport(s) (mobile, tablet, desktop), theme (light/dark), and component states (default, hover, focus, active, disabled, loading, error, empty).
2. **Structured Comparison Checklist:**
   - **Layout & Spacing:** Alignment, grid/flex gaps, padding, margins, safe-area insets.
   - **Typography:** Font family, weight, size, line-height, truncation/wrapping behavior.
   - **Color & Contrast:** Design token match (no hardcoded hex drift), WCAG 2.2 AA contrast (4.5:1 normal text, 3:1 large/UI).
   - **Interactive States & Micro-interactions:** Focus ring visibility, error states, skeleton loaders, responsive reflow.
3. **Severity Ranking:**
   - **P0 (Blocker):** Broken layout, overlapping/unclickable CTA, unreadable contrast, clipped critical content.
   - **P1 (High):** Wrong design token/color, misaligned grid, missing interactive/error state.
   - **P2 (Low):** Minor spacing/typography delta (< 4px) that does not impair usability.
4. **Evidence Rule:** Attach or cite exact screenshot/DOM computed-style measurements. If live rendering is unavailable, mark as **DEGRADED (Static CSS/Token Audit Only)** and never claim visual parity.
