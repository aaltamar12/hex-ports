import type { Account, AccountRepository } from "../../core/ports/AccountRepository";
import crypto from "crypto";

export class InMemoryAccountRepository implements AccountRepository {
  private store = new Map<string, Account>();

  async findById(id: string) { return this.store.get(id) ?? null; }
  async findByOwner(ownerId: string) { return [...this.store.values()].filter((a) => a.ownerId === ownerId); }
  async save(account: Account) { this.store.set(account.id, account); }
  async update(id: string, patch: Partial<Account>) {
    const existing = this.store.get(id);
    if (!existing) throw new Error(`Account not found: ${id}`);
    this.store.set(id, { ...existing, ...patch });
  }

  seed(): { aliceId: string; bobId: string } {
    const aliceId = crypto.randomUUID();
    const bobId = crypto.randomUUID();
    this.store.set(aliceId, { id: aliceId, ownerId: "alice", balanceCents: 10000, currency: "USD", createdAt: new Date() });
    this.store.set(bobId, { id: bobId, ownerId: "bob", balanceCents: 5000, currency: "USD", createdAt: new Date() });
    return { aliceId, bobId };
  }
}
