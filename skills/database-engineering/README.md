# database-engineering

Consolidates `dba-agent` and `migration-reviewer` into a unified skill for SQL/schema performance engineering and zero-downtime database migration safety analysis.

## Purpose

- **Query & Schema Performance**: Diagnose slow queries, N+1 patterns, missing indexes, lock contention, and sharding/partitioning trade-offs.
- **Migration Safety & Rollback**: Audit Knex, Prisma, TypeORM, Sequelize, or raw SQL migrations for lock risks, destructive changes, and rollback completeness, generating stakeholder-ready advisory reports.

## Usage

- *"Analyze this `EXPLAIN ANALYZE` output and suggest indexes with write trade-offs."*
- *"Review this Prisma/Knex/SQL migration for lock risks and rollback safety."*

## Examples

- [Query Optimization](examples/01-query-optimization.md)
- [Safe Migration](examples/02-safe-migration.md)
- [Knex NOT NULL Column](examples/01-knex-not-null-column.md)
- [Informal Multi-Table Migration](examples/02-informal-multi-table.md)

## Limitations

- Cannot verify real production cardinality or lock wait times without actual `EXPLAIN` / telemetry data.
- Does not execute DDL against live databases; outputs are advisory until approved by authorized owners.
