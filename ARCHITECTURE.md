# Architecture — Hexagonal (Ports & Adapters)

## Dependency Rule
Arrows show import direction. The core imports nothing from adapters.

```
┌─────────────────────────────────────────────┐
│              Core (Domain)                  │
│                                             │
│  TransferFunds ──uses──► AccountRepository  │◄── InMemoryAccountRepository
│                   (port/interface)          │◄── PostgresAccountRepository
│                                             │
│  TransferFunds ──uses──► EventPort          │◄── NullEventAdapter
│                   (port/interface)          │◄── InMemoryEventAdapter
│                                             │
└─────────────────────────────────────────────┘
         ▲
         │  HTTP Adapter (accountRoutes.ts)
         │  injects adapters at bootstrap
```

## Transfer Funds Sequence

```
POST /transfer
     │
     ▼
accountRoutes.ts (HTTP Adapter)
     │  parse body → input dto
     ▼
TransferFunds.execute({ fromId, toId, amount })
     │  findById(fromId) via AccountRepository port
     │  findById(toId)
     │  validate balance
     │  save(src) + save(dst)
     │  publish(FundsTransferred) via EventPort
     ▼
200 OK
```

## Files
```
src/
  core/
    usecases/TransferFunds.ts
    ports/
      AccountRepository.ts   ← inbound port
      NotificationPort.ts    ← outbound port
      EventPort.ts           ← outbound port (NEW)
  adapters/
    persistence/InMemoryAccountRepository.ts
    http/accountRoutes.ts
```
