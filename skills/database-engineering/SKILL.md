---
name: database-engineering
description: >
  Analyzes SQL queries, schema integrity, and database migrations for safety,
  locks, and rollback. Do NOT use for application code review or backend service design.
compatibility: Requires workspace read access to schemas, queries, or migration files.
metadata:
  version: "1.2.0"
  author: Fábio Ferreccio
  tags:
    - database
    - sql
    - migrations
    - performance
    - indexing
    - rollback
  triggers:
    - optimize slow query
    - analyze EXPLAIN ANALYZE
    - review database migration
    - check migration lock risk
    - plan table partitioning or sharding
  scope: workspace
  tools:
    - filesystem
  security:
    network: false
    filesystem: read
    terminal: sandboxed
---

# Goal

Provide evidence-based database performance tuning, schema integrity auditing, and zero-downtime migration safety analysis with concrete rollback plans.

# Language

- **User interaction & reports:** Brazilian Portuguese (PT-BR).
- **SQL, DDL, and execution plan analysis:** Standard English SQL.

# Context Loading

Load supporting files **only** when the matching mode activates:

| Mode | Trigger | Load On Demand |
|---|---|---|
| **Query & Schema Performance** | Slow queries, `EXPLAIN`, N+1, indexes, partitioning, isolation/anomalies | `references/dba-principles.md`, `references/ddia-storage-and-isolation.md`, `graph/dba-heuristics.yaml` |
| **Migration Safety & Rollback** | Knex, Prisma, TypeORM, Sequelize, raw SQL DDL | `references/migration-safety-checklist.md`, `graph/migration-heuristics.yaml` |

# Modes & Procedure

## Mode 1: Query & Schema Performance
1. Inspect the query, schema, ORM definitions, and any provided `EXPLAIN ANALYZE` or lock metrics.
2. Identify sequential scans, missing/redundant indexes, N+1 loops, implicit type casts, skew, or transaction/lock contention.
3. Evaluate read vs. write trade-offs using **differential baseline measurement** (compare baseline vs. proposed `EXPLAIN ANALYZE` plan/timing) and propose incremental, reversible changes with rollback SQL.

## Mode 2: Migration Safety & Rollback
1. Parse the migration (Knex, Prisma, TypeORM, Sequelize, Django, Rails, or raw SQL) into equivalent DDL operations.
2. Classify lock duration, table rewrites, `NOT NULL` without default, column drops/renames, and replication lag risk.
3. Ask at most 3 targeted clarification questions only if engine/table scale/zero-downtime constraints cannot be inferred from the repo.
4. Produce a structured advisory summary (including Slack-ready stakeholder report when requested) plus forward and rollback SQL.

# Guardrails & Contract

- **Evidence required:** Never invent `EXPLAIN ANALYZE` outputs, row counts, or lock timings. If execution metrics are absent, state them as unknown and request or mark as inferred.
- **Advisory authority:** Migration reports inform human reviewers; final production sign-off belongs to authorized team leads/DBAs.
- **Read-only default:** Do not modify migrations, schemas, or execute DDL against databases without explicit user approval.
- **Stop if:** Destructive data loss (`DROP`/`TRUNCATE`) has no backup or rollback path — flag as a blocker immediately.
