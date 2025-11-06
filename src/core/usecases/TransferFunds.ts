import { AccountRepository } from "../ports/AccountRepository";

export class InsufficientFundsError extends Error {
  constructor(accountId: string, available: number, requested: number) {
    super(
      `Insufficient funds in account ${accountId}: ` +
      `available ${available}, requested ${requested}`
    );
    this.name = "InsufficientFundsError";
  }
}

export class AccountNotFoundError extends Error {
  constructor(id: string) {
    super(`Account not found: ${id}`);
    this.name = "AccountNotFoundError";
  }
}

interface TransferInput {
  fromId: string;
  toId: string;
  amount: number;
}

export class TransferFunds {
  constructor(private readonly accounts: AccountRepository) {}

  async execute({ fromId, toId, amount }: TransferInput): Promise<void> {
    if (amount <= 0) throw new Error("Transfer amount must be positive");

    const [source, dest] = await Promise.all([
      this.accounts.findById(fromId),
      this.accounts.findById(toId),
    ]);

    if (!source) throw new AccountNotFoundError(fromId);
    if (!dest)   throw new AccountNotFoundError(toId);

    if (source.balance < amount) {
      throw new InsufficientFundsError(fromId, source.balance, amount);
    }

    await Promise.all([
      this.accounts.save({ ...source, balance: source.balance - amount }),
      this.accounts.save({ ...dest,   balance: dest.balance   + amount }),
    ]);
  }
}
