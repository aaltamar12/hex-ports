import type { AccountRepository } from "../ports/AccountRepository";
import type { NotificationPort } from "../ports/NotificationPort";

interface TransferInput { fromId: string; toId: string; amountCents: number }

export class TransferFunds {
  constructor(
    private readonly accounts: AccountRepository,
    private readonly notifications: NotificationPort
  ) {}

  async execute({ fromId, toId, amountCents }: TransferInput): Promise<void> {
    if (amountCents <= 0) throw new Error("Amount must be positive");

    const [from, to] = await Promise.all([
      this.accounts.findById(fromId),
      this.accounts.findById(toId),
    ]);

    if (!from) throw new Error(`Account not found: ${fromId}`);
    if (!to) throw new Error(`Account not found: ${toId}`);
    if (from.currency !== to.currency) throw new Error("Currency mismatch");
    if (from.balanceCents < amountCents) throw new Error("Insufficient funds");

    await Promise.all([
      this.accounts.update(fromId, { balanceCents: from.balanceCents - amountCents }),
      this.accounts.update(toId, { balanceCents: to.balanceCents + amountCents }),
    ]);

    await this.notifications.notifyTransfer(fromId, toId, amountCents);

    if (from.balanceCents - amountCents < 1000) {
      await this.notifications.notifyLowBalance(fromId, from.balanceCents - amountCents);
    }
  }
}
