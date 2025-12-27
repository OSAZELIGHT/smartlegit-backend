"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
router.post("/", auth_1.authenticate, (req, res) => {
    res.json({ success: true, message: "Upload endpoint placeholder" });
});
exports.default = router;
