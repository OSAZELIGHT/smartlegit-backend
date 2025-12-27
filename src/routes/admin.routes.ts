import { Router } from "express";
import { authenticate, requireAdmin } from "../middlewares/auth";
import { User } from "../models/User";
import { WorkerProfile } from "../models/WorkerProfile";

const router = Router();

// USERS
router.get("/users", authenticate, requireAdmin, async (req, res) => {
  const users = await User.findAll({
    attributes: ["id", "email", "role", "status", "createdAt"],
  });
  res.json(users);
});

// WORKERS (LIST)
router.get("/workers", authenticate, requireAdmin, async (req, res) => {
  const workers = await WorkerProfile.findAll();
  res.json(workers);
});

// WORKER DETAILS
router.get("/workers/:id", authenticate, requireAdmin, async (req, res) => {
  const worker = await WorkerProfile.findByPk(req.params.id);
  if (!worker) return res.status(404).json({ error: "Worker not found" });
  res.json(worker);
});

// APPROVE
router.put("/workers/:id/approve", authenticate, requireAdmin, async (req, res) => {
  const worker = await WorkerProfile.findByPk(req.params.id);
  if (!worker) return res.status(404).json({ error: "Worker not found" });

  worker.set("status", "approved");
  await worker.save();
  res.json({ success: true });
});

// SUSPEND
router.put("/workers/:id/suspend", authenticate, requireAdmin, async (req, res) => {
  const worker = await WorkerProfile.findByPk(req.params.id);
  if (!worker) return res.status(404).json({ error: "Worker not found" });

  worker.set("status", "suspended");
  await worker.save();
  res.json({ success: true });
});

// ACTIVATE
router.put("/workers/:id/activate", authenticate, requireAdmin, async (req, res) => {
  const worker = await WorkerProfile.findByPk(req.params.id);
  if (!worker) return res.status(404).json({ error: "Worker not found" });

  worker.set("status", "approved");
  await worker.save();
  res.json({ success: true });
});

export default router;
