# engineering-review

Consolidates `code-review`, `bug-hunter`, `qa-engineer`, `security-engineer`, and `quality-gate` into a single proportional engineering review suite with explicit modes and strict side-effect guardrails.

## Purpose

- **`diff-review` (default)**: Polyglot PR/branch/file review with `file:line` anchors, Door classification, and opt-in inline posting.
- **`bug-sweep`**: Adversarial bug hunting and test-fragility / mock-inflation audit.
- **`qa-strategy`**: Failure-scenario discovery, AAA/TDD verification, and edge-case test design.
- **`security-audit`**: Static OWASP Top 10, secrets, authz, and dependency risk analysis with CVSS scoring.
- **`release-gate` (opt-in)**: Full multi-lens production gate with optional container test execution.

## Usage

- *"Review my current branch changes for correctness, architecture, and security."*
- *"Run an adversarial bug sweep and test fragility audit across `src/billing/`."*
- *"Run a full `release-gate` check on this repository."*

## Examples

- [Branch Review](examples/branch-review.md) | [MR Review](examples/mr-review.md) | [File Review](examples/file-review.md) | [Polyglot Review](examples/polyglot-review.md)
- [Bug Hunter Full Sweep](examples/bug-hunter-full-sweep.md) | [Bug Hunter Test Audit](examples/bug-hunter-test-audit.md)
- [QA Strategy Examples](examples/qa-example-01.md) | [Security Audit Examples](examples/security-example-01.md)
- [Quality Gate Usage](examples/quality-gate-usage.md)

## Limitations

- Read-only by default: index writes, `.gitignore` edits, container provisioning, and PR comments require explicit user confirmation.
- Active live-target penetration testing remains separated in `web-pentest-agent`.
