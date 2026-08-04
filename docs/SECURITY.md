# Security Model — PIP Enterprise

## Classification

| Level | Examples | Controls |
|-------|----------|----------|
| Public | Marketing brochure PDFs (approved) | Standard auth |
| Internal | Property inventory, availability | Auth + RBAC + audit |
| Confidential | Pricing, client proposals, broker terms | Field ACL + watermark + export gates |
| Restricted | Legal docs, PII, deal strategy | Column encryption + approval + no print |

## Anti-exfiltration posture

True OS-level screenshot/screen-recording blocking is **not possible** in a browser. PIP implements a **defense-in-depth deterrence + detection** model:

1. **Dynamic watermark** — user email, employee ID, timestamp, session ID, IP rendered at low opacity across sensitive surfaces; rotates periodically.
2. **Capture detection** — listen for `getDisplayMedia`, PrintScreen heuristics, visibility/focus anomalies; emit `SCREEN_CAPTURE_ATTEMPT` audit events.
3. **Copy / print / download policy** — CSS + JS restrictions; server-enforced export permissions.
4. **Session risk** — concurrent sessions, new device, geo anomaly → step-up MFA or lock.
5. **Immutable audit** — every view/export/generate action logged with before/after where applicable.

## Activity log schema (immutable)

```json
{
  "id": "uuid",
  "occurredAt": "ISO-8601",
  "actorId": "uuid",
  "actorEmail": "string",
  "action": "VIEW|CREATE|UPDATE|DELETE|SEARCH|UPLOAD|DOWNLOAD|EXPORT|PROPOSAL_GENERATE|LOGIN|LOGOUT|PERMISSION_CHANGE|SCREEN_CAPTURE_ATTEMPT",
  "resourceType": "Property|Proposal|Import|User|Filter|...",
  "resourceId": "string",
  "ip": "string",
  "deviceId": "string",
  "userAgent": "string",
  "before": {},
  "after": {},
  "reason": "string|null",
  "riskScore": 0
}
```

Logs are append-only (no UPDATE/DELETE grants for app roles). SIEM ships via OpenTelemetry / syslog.
