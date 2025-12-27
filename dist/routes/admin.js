"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const User_1 = require("../models/User");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
router.get("/users", auth_1.authenticate, async (req, res) => {
    try {
        const users = await User_1.User.findAll({
            attributes: ["id", "email", "role", "status", "createdAt"],
        });
        res.json(users);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to fetch users" });
    }
});
exports.default = router;
