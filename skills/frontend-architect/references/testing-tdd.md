# Frontend Testing Standard: Unit (TDD/AAA), Integration, E2E & Visual Audit

## 1. Test-Driven Development (TDD) Workflow

Always follow the 3-step TDD cycle:

1. **RED**: Write a failing unit/component test that defines the expected behavior, component contract, and accessible roles.
2. **GREEN**: Implement the minimal component or function code necessary to pass the test.
3. **REFACTOR**: Clean up component structure, styling, or performance without breaking existing assertions.

---

## 2. Triple AAA (Arrange, Act, Assert) Pattern Standard

Every unit, component, or hook test MUST strictly follow the **Triple AAA Pattern**:

```typescript
test('should perform specific action when triggered', async () => {
  // 1. ARRANGE: Render component, mock data/hooks, setup user event
  const user = userEvent.setup();
  const handleSelect = vi.fn();
  render(<Select options={['Option 1', 'Option 2']} onSelect={handleSelect} />);

  // 2. ACT: Interact with the component (clicks, keypresses, inputs)
  const trigger = screen.getByRole('combobox');
  await user.click(trigger);
  const option = screen.getByRole('option', { name: 'Option 1' });
  await user.click(option);

  // 3. ASSERT: All assertions (expect) MUST be grouped exclusively at the END
  expect(handleSelect).toHaveBeenCalledTimes(1);
  expect(handleSelect).toHaveBeenCalledWith('Option 1');
  expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
});
```

### Strict Rule:
- DO NOT mix `expect(...)` inside the `ACT` block.
- Place ALL assertions (`expect`) together in the `ASSERT` block at the bottom of the test function.
- Query by accessible roles (`getByRole`, `getByLabelText`) first; reserve `data-testid` for non-semantic containers.

---

## 3. Integration Testing (Network Boundaries & Async UI States)

Test feature containers with realistic network boundaries using **MSW (Mock Service Worker)** instead of mocking internal hooks or `fetch` manually:

- **Mandatory Async States:** Always cover **Loading** (skeleton/spinner + disabled double-submit), **Success** (populated UI), **Empty** (zero-item empty state), **Error** (network 500/422 + retry CTA), and **Optimistic Rollback** (when using TanStack Query mutations).
- **Contract Alignment:** Validate that adapter/RPC responses (e.g., `sdkgen` or OpenAPI clients) normalize error shapes consistently before reaching UI components.

---

## 4. E2E & Design-to-Code Visual Auditing (Playwright)

Reserve E2E tests for critical user journeys (authentication, checkout, core mutations):

- **Deterministic Locators & Waits:** Use `getByRole` / `getByLabel` / `getByTestId`. Never use arbitrary `waitForTimeout`; wait for network responses or visible state transitions.
- **Accessibility Gate in E2E:** Run `axe-core` assertions on critical pages/modals to catch WCAG 2.2 regressions automatically.
- **Design-to-Code Visual Audit Checklist:** When validating rendered UI against design tokens or UI specs:
  1. Verify viewport matrix (mobile, tablet, desktop) and themes (light/dark).
  2. Check layout spacing, typography truncation/wrapping, design token fidelity (no hardcoded hex drift), and interactive states (hover, focus ring, disabled, error).
  3. If a live browser is unavailable, report **DEGRADED (Static CSS/Token Audit Only)** — never claim visual parity without rendered evidence.

---

## 5. Frontend Exploratory Heuristics Checklist

Before closing a UI feature, probe these high-yield failure surfaces:

- **Input Boundaries:** Copy-paste, browser autofill, IME/accents/emojis, leading/trailing spaces, max-length +1, negative/decimal edge values, and rapid double-submit clicks.
- **Feedback & Accessibility:** Focus trapping in modals/drawers, `aria-describedby` error linking, screen-reader live regions (`aria-live`), and keyboard-only navigation (`Tab`, `Enter`, `Escape`, arrow keys).
- **Navigation & State Resilience:** Browser Back/Forward buttons, page reload mid-flow, expired auth session redirect, and offline/slow-3G behavior.
