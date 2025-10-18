import { Router } from "express";
import { TransferFunds } from "../../core/usecases/TransferFunds";
import type { AccountRepository } from "../../core/ports/AccountRepository";
import type { NotificationPort } from "../../core/ports/NotificationPort";

export function createAccountRouter(repo: AccountRepository, notifications: NotificationPort): Router {
  const router = Router();
  const transferFunds = new TransferFunds(repo, notifications);

  router.post("/transfer", async (req, res) => {
    const { fromId, toId, amountCents } = req.body;
    await transferFunds.execute({ fromId, toId, amountCents });
    res.json({ ok: true });
  });

  router.get("/accounts/owner/:ownerId", async (req, res) => {
    const accounts = await repo.findByOwner(req.params.ownerId);
    res.json(accounts);
  });

  return router;
}
