import { Router } from "express";

const router = Router();

/**
 * Admin base route
 * GET /api/admin
 */
router.get("/", (_req, res) => {
  res.json({
    role: "admin",
    status: "Admin API running"
  });
});

export default router;
