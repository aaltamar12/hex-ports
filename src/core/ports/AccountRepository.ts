export interface Account {
  id: string;
  balance: number;
  currency: string;
  ownerId: string;
}

/**
 * AccountRepository — inbound port (driven side).
 * Implementations: InMemoryAccountRepository (tests), PostgresAccountRepository (prod).
 */
export interface AccountRepository {
  findById(id: string): Promise<Account | null>;
  save(account: Account): Promise<void>;
  findByOwnerId(ownerId: string): Promise<Account[]>;
}
