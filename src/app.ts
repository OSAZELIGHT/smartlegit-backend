import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import workerRoutes from "./routes/worker.routes";
import adminRoutes from "./routes/admin.routes";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.use("/api/worker", workerRoutes);
app.use("/api/admin", adminRoutes);

app.get("/", (_, res) => {
  res.json({ app: "SmartLegit Workers", status: "Running" });
});

export default app;
import uploadRoute from "./routes/upload.route";
app.use("/api/uploads", uploadRoute);
import authRoutes from "./routes/auth.routes";
app.use("/api/auth", authRoutes);
import uploadRoutes from "./routes/upload.routes";
app.use("/api/upload", uploadRoutes);
