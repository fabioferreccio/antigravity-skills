# DDIA Storage Engines, Isolation Levels & Concurrency Anomalies

Actionable database internals distilled from *Designing Data-Intensive Applications* (Martin Kleppmann) for query tuning, schema design, and migration safety.

---

## 1. Storage Engine Trade-Offs (B-Tree vs. LSM-Tree)

| Engine Family | Examples | Strengths | Watch-Outs |
|---|---|---|---|
| **B-Tree** | PostgreSQL, MySQL InnoDB | Predictable point reads, range scans, strong in-place row locking | Write amplification (WAL + page splits), fragmentation/bloat (`VACUUM` needed in Postgres) |
| **LSM-Tree** | RocksDB, Cassandra, ScyllaDB | Very high sequential write throughput, lower disk space | Compaction I/O spikes, tail-latency jitter on reads without Bloom filters |

---

## 2. Transaction Isolation Levels & Concurrency Anomalies

Never assume default isolation (`Read Committed` in Postgres/Oracle; `Repeatable Read` in MySQL) prevents race conditions in financial, inventory, or quota flows:

| Anomaly | What Goes Wrong | Prevention |
|---|---|---|
| **Lost Update** | Two concurrent read-modify-write transactions overwrite each other | Atomic `UPDATE ... SET x = x - 1 WHERE x >= 1`, `SELECT ... FOR UPDATE`, or Optimistic Locking (`version` column) |
| **Write Skew** | Two transactions read overlapping preconditions and write disjoint rows, violating a global invariant (e.g., double-booking, last on-call doctor) | `SERIALIZABLE` isolation or materializing conflicts via explicit lock row / unique constraint |
| **Phantom Read** | Range query changes between reads in the same transaction | `SERIALIZABLE` (SSI) or predicate/gap locking |

---

## 3. Distributed Data & Outbox Rules
- **Transactional Outbox:** Persist domain state + outbox event in the same ACID transaction; never rely on dual-writes across DB and broker.
- **Replication Lag:** Flag read-after-write queries routed to async read replicas — route user-owned writes/reads to primary or track LSN/GTID watermarks.
