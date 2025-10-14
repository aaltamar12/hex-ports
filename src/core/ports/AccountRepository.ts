export interface Account {
  id: string;
  ownerId: string;
  balanceCents: number;
  currency: string;
  createdAt: Date;
}

export interface AccountRepository {
  findById(id: string): Promise<Account | null>;
  findByOwner(ownerId: string): Promise<Account[]>;
  save(account: Account): Promise<void>;
  update(id: string, patch: Partial<Account>): Promise<void>;
}
