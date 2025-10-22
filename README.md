# hex-ports — Hexagonal Architecture (Ports & Adapters)

## Pattern: Hexagonal Architecture
The application core exposes typed ports (interfaces). Adapters implement
those ports. The core never imports any adapter — dependency flows inward.

## Why this pattern?
- **Adapter swap**: swap the in-memory repo for Postgres without touching use cases.
- **Testability**: inject a fake adapter in tests — no HTTP, no DB required.
- **Explicit contracts**: ports define the API between layers in the type system.

## When to use it?
- Applications with multiple delivery mechanisms (HTTP, CLI, queue consumer).
- When testability of the core is a first-class concern.
- Long-lived codebases where infrastructure will change.

## How to run
```bash
npm install
npm test
npx ts-node src/index.ts
```
