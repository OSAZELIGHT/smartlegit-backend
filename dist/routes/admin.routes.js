"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middlewares/auth");
const User_1 = require("../models/User");
const WorkerProfile_1 = require("../models/WorkerProfile");
const router = (0, express_1.Router)();
// GET all users
router.get("/users", auth_1.authenticate, async (req, res) => {
    const users = await User_1.User.findAll({
        attributes: ["id", "email", "role", "status", "createdAt"],
    });
    res.json(users);
});
// GET all workers
router.get("/workers", auth_1.authenticate, async (req, res) => {
    const workers = await WorkerProfile_1.WorkerProfile.findAll();
    res.json(workers);
});
// APPROVE worker
router.put("/workers/:id/approve", auth_1.authenticate, async (req, res) => {
    const worker = await WorkerProfile_1.WorkerProfile.findByPk(req.params.id);
    if (!worker) {
        return res.status(404).json({ error: "Worker not found" });
    }
    worker.set("status", "approved");
    await worker.save();
    res.json({ success: true, worker });
});
exports.default = router;
