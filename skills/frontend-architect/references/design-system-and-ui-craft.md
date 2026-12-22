# Design Systems, UI Craft & Modern React/JS Fundamentals

Actionable frontend architecture heuristics distilled from *Atomic Design* (Brad Frost), *Design Systems* (Alla Kholmatova), *Expressive Design Systems* (Yesenia Perez-Cruz), *Refactoring UI* (Adam Wathan & Steve Schoger), *You Don't Know JS Yet* (Kyle Simpson), and *Learning React* (Alex Banks & Eve Porcello).

---

## 1. Design System Architecture (Frost, Kholmatova, Perez-Cruz)
- **Atomic Taxonomy:** Compose **Atoms** (primitives: Button, Input, Icon) → **Molecules** (SearchField, FormRow) → **Organisms** (Header, DataTable) → **Templates/Pages**. Keep business state out of Atoms and Molecules.
- **Semantic Design Tokens:** Separate primitive scales (`blue-600`, `space-4`) from semantic intent tokens (`color-action-primary`, `surface-danger`, `space-stack-md`) so whitelabeling and dark mode work without component rewrites.
- **Functional vs. Perceptual Patterns (Kholmatova):** Pair functional UI components with perceptual brand/voice rules (typography rhythm, motion curves, density) so the system stays expressive rather than generic (Perez-Cruz).

---

## 2. UI Craft & Visual Hierarchy (*Refactoring UI*)
- **Hierarchy Beyond Font Size:** Combine font weight, color contrast, and whitespace — de-emphasize secondary labels/borders instead of making primary text louder.
- **Spacing & Sizing Scales:** Use a constrained geometric spacing scale (e.g., 4/8/12/16/24/32/48/64px) and generous breathing room between distinct groups (*Law of Proximity*).
- **Real Content & States:** Design for long strings, truncation, zero-data empty states, and inline validation errors — never only ideal placeholder text.

---

## 3. Modern JS & React Traps (*YDKJS Yet* & *Learning React*)
- **Closures & Stale State:** Watch for stale closures in `useEffect`, timers, and event listeners; prefer functional state updates (`setState(prev => ...)`).
- **Immutability & Identity:** Never mutate state objects/arrays in place; avoid creating unstable inline object/function references on hot lists when memoized children depend on referential equality.
- **Derived State Over Sync Effects:** Compute derived values during render instead of synchronizing state via `useEffect` (eliminates cascading re-renders and race conditions).
