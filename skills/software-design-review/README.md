# software-design-review

Consolidates `clean-architecture` and `codebase-design` into a unified software structure and modularity skill combining Clean Architecture boundary discipline with John Ousterhout's Deep Modules design philosophy.

## Purpose

- **Clean Architecture & Dependency Mode**: Enforce inward dependency rules, Ports & Adapters, domain invariants, DDD, CQRS, and error boundaries.
- **Deep Modules & Refactoring Mode**: Identify shallow pass-through layers, classitis, and information leakage, consolidating them into high-leverage deep modules.

## Usage

- *"Audit module boundaries and dependency direction in `src/orders/`."*
- *"Identify shallow pass-through services and propose a deep module refactoring."*

## Examples

- [Complex Saga](examples/complex-saga.md)
- [Payment Gateways](examples/payment-gateways.md)
- [Collapsing Shallow Modules](examples/01-collapsing-shallow-modules.md)

## Limitations

- Static design analysis adapts to the repository's real conventions and requires user approval before applying refactors.
