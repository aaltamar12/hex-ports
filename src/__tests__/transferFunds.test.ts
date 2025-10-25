import { TransferFunds } from "../core/usecases/TransferFunds";
import { InMemoryAccountRepository } from "../adapters/persistence/InMemoryAccountRepository";

interface Account {
  id: string;
  balance: number;
  currency: string;
}

function makeRepo(accounts: Account[]) {
  const repo = new InMemoryAccountRepository();
  for (const a of accounts) (repo as any).store.set(a.id, a);
  return repo;
}

describe("TransferFunds", () => {
  test("deducts source and credits destination", async () => {
    const repo = makeRepo([
      { id: "src", balance: 1000, currency: "USD" },
      { id: "dst", balance: 200, currency: "USD" },
    ]);
    const uc = new TransferFunds(repo);
    await uc.execute({ fromId: "src", toId: "dst", amount: 300 });
    const src = await repo.findById("src");
    const dst = await repo.findById("dst");
    expect(src!.balance).toBe(700);
    expect(dst!.balance).toBe(500);
  });

  test("throws InsufficientFundsError when balance too low", async () => {
    const repo = makeRepo([
      { id: "src", balance: 50, currency: "USD" },
      { id: "dst", balance: 0, currency: "USD" },
    ]);
    const uc = new TransferFunds(repo);
    await expect(uc.execute({ fromId: "src", toId: "dst", amount: 100 }))
      .rejects.toThrow("Insufficient funds");
  });

  test("throws when account not found", async () => {
    const repo = makeRepo([{ id: "src", balance: 500, currency: "USD" }]);
    const uc = new TransferFunds(repo);
    await expect(uc.execute({ fromId: "src", toId: "ghost", amount: 100 }))
      .rejects.toThrow("not found");
  });
});
