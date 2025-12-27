import { Router } from "express";
import { User } from "../models/User";
import { authenticate } from "../middlewares/auth";

const router = Router();

router.get("/users", authenticate, async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ["id", "email", "role", "status", "createdAt"],
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

export default router;
