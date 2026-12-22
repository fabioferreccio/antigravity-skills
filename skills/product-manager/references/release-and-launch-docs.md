# Post-Delivery Product Documentation & Launch Comms

Use this reference when generating user-facing or internal launch documentation from a delivered PRD, Epic, Story, or Pull Request — completely tool-agnostic.

## Supported Deliverables (Generate Only What Is Requested)

1. **Release Notes (Changelog / Customer-Facing):**
   - Outcome-first headline (what the user can now do, not internal refactor details).
   - Categorized bullets: **New**, **Improved**, **Fixed**, and **Breaking / Action Required** (if any).
2. **Product Manual / Feature Guide:**
   - Who it is for, prerequisites/permissions, step-by-step usage flow, expected results, and known limitations.
3. **Support & Troubleshooting FAQ:**
   - Top 3–5 likely user/support questions, common error states with concrete recovery steps, and escalation triggers.
4. **Internal Launch Announcement:**
   - 3-line executive summary (Problem solved → What shipped → Expected impact/KPI), target audience, rollout status, and link to manual/FAQ.

## Strict Grounding & SemVer Alignment Rules
- Always include the exact **SemVer version** and **Release Stage** (`alpha`, `beta`, `rc`, or `Official GA`) in the header.
- Calibrate audience & tone by stage: `alpha` = internal/known-issues focus; `beta` = pilot feedback & caveats; `Official GA` (`1.0.0+`) = customer-ready value & support readiness.
- For any **MAJOR** release (`X.0.0` where `X >= 2`), include a mandatory **Breaking Changes & Migration Guide** section.
- Never invent UI labels, flags, or rollout dates — read from the delivered spec/code or mark `not provided`.
- Keep language clear and free of internal engineering jargon (e.g., avoid raw ticket IDs, PR numbers, or internal acronyms in customer-facing text).
