import { Router } from "express";
import { createWorkerProfile, uploadPassport, getMyWorkerProfile } from "../controllers/worker.controller";

const router = Router();

router.post("/profile", createWorkerProfile);
router.post("/passport", uploadPassport);
router.get("/profile", getMyWorkerProfile);

export default router;
