# ADR-001: Streaming Import for 20GB+ Workbooks

## Status
Accepted

## Context
Operational Excel files exceed 20 GB. Loading them into browser or API memory is impossible.

## Decision
- Accept uploads via resumable protocol to object storage (MinIO).
- Parse with streaming readers (SAX/OpenXML, not DOM).
- Stage in chunked batches with validation + mapping.
- Promote via approval workflow; support batch rollback.

## Consequences
Import UX is asynchronous (progress via SignalR). Users never open raw 20 GB files in the UI.
