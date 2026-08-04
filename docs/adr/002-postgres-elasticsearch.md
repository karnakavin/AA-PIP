# ADR-002: Dual Store — PostgreSQL + Elasticsearch

## Status
Accepted

## Context
Transactional integrity and natural-language / faceted search have conflicting access patterns.

## Decision
PostgreSQL (PostGIS) is system of record. Elasticsearch indexes denormalized property documents for NL search and facets. Hydrate authoritative records from Postgres by ID after search.

## Consequences
Eventual consistency window after writes; outbox pattern keeps ES in sync.
