import express from "express";
import { InMemoryAccountRepository } from "./adapters/persistence/InMemoryAccountRepository";
import { createAccountRouter } from "./adapters/http/accountRoutes";
import type { NotificationPort } from "./core/ports/NotificationPort";

const repo = new InMemoryAccountRepository();
const { aliceId, bobId } = repo.seed();
console.log(`Seeded — Alice: ${aliceId}, Bob: ${bobId}`);

const notifications: NotificationPort = {
  async notifyTransfer(from, to, amount) { console.log(`[notify] Transfer $${amount / 100} from ${from} to ${to}`); },
  async notifyLowBalance(id, balance) { console.log(`[notify] Low balance on ${id}: $${balance / 100}`); },
};

const app = express();
app.use(express.json());
app.use("/api", createAccountRouter(repo, notifications));
app.listen(3000, () => console.log("Hexagonal API on :3000"));
