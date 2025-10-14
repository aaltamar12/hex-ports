export interface NotificationPort {
  notifyTransfer(fromId: string, toId: string, amountCents: number): Promise<void>;
  notifyLowBalance(accountId: string, balanceCents: number): Promise<void>;
}
