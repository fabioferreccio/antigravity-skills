# Interactive Journey Prototyping Protocol

Use this reference when turning a UX proposal into a fast, clickable code prototype for stakeholder or user validation.

## 1. Scope & Journey Lock
1. Map the ordered screens/steps of the target journey (happy path + key failure state).
2. Confirm the path with `ask_question` before writing code:
   - **Standalone Prototype:** Lightweight Vite/React/HTML project using the project's design tokens/components (fastest for new screens).
   - **Isolated App Copy:** Separate local copy modifying an existing screen in-place with mocked APIs (highest fidelity for changes inside an existing app).
3. Persist a concise `JOURNEY.md` inside the prototype folder recording screens, decisions, and open assumptions so work can resume cleanly across sessions.

## 2. Mandatory Scenario Switcher
Every navigable prototype must include a subtle, non-intrusive **Scenario Switcher** control (e.g., bottom-left floating pill) allowing testers to toggle:
- `Default (Populated)`
- `Empty State`
- `Loading / Slow Network`
- `Error / Recovery`
- `Permission Denied / Restricted Role`

## 3. Pre-Delivery Critique & Honest Handoff Disclosure
Before sharing the prototype, review every rendered state (or mark `not visually verified` if no browser is available) and always include an explicit **Real vs. Simulated** block:
- **What is real:** Interactive navigation, real design tokens/components, responsive layout.
- **What is simulated:** Example data, mocked API responses, non-functional unrelated nav links.
- **Open design doubts:** Any assumption made to unblock the prototype — never ship a guess disguised as a final decision.
