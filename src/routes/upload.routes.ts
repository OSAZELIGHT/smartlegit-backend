import { Router } from "express";
import multer from "multer";
import path from "path";
import { WorkerProfile } from "../models/WorkerProfile";
import { authMiddleware } from "../middlewares/auth";

const router = Router();

const upload = multer({
  storage: multer.diskStorage({
    destination: path.join(__dirname, "..", "..", "uploads"),
    filename: (_, file, cb) => {
      const ext = path.extname(file.originalname);
      const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, unique + ext);
    }
  })
});

router.post("/passport", authMiddleware, upload.single("passport"), async (req, res) => {
  const userId = (req as any).user.id;

  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const profile = await WorkerProfile.findOne({ where: { userId } });

  if (!profile)
    return res.status(404).json({ error: "Profile not found" });

  (profile as any).passportImage = req.file.filename;
  await profile.save();

  res.json({ message: "Passport uploaded", filename: req.file.filename });
});

export default router;
