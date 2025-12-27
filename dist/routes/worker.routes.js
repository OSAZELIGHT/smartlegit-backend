"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const worker_controller_1 = require("../controllers/worker.controller");
const router = (0, express_1.Router)();
router.post("/profile", worker_controller_1.createWorkerProfile);
router.post("/passport", worker_controller_1.uploadPassport);
router.get("/profile", worker_controller_1.getMyWorkerProfile);
exports.default = router;
