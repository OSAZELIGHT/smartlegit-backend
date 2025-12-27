import { Router } from "express";
import { authenticate } from "../middlewares/auth";

const router = Router();

router.post("/", authenticate, (req, res) => {
  res.json({ success: true, message: "Upload endpoint placeholder" });
});

export default router;
