"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const uuid_1 = require("uuid");
const User_1 = require("../models/User");
const register = async (req, res) => {
    const { email, password, role } = req.body;
    const exists = await User_1.User.findOne({ where: { email } });
    if (exists)
        return res.status(400).json({ error: "Email already exists" });
    const hashed = await bcrypt_1.default.hash(password, 10);
    const user = await User_1.User.create({
        id: (0, uuid_1.v4)(),
        email,
        password: hashed,
        role
    });
    res.json({ success: true, user });
};
exports.register = register;
const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User_1.User.findOne({ where: { email } });
    if (!user)
        return res.status(404).json({ error: "User not found" });
    const match = await bcrypt_1.default.compare(password, user.password);
    if (!match)
        return res.status(401).json({ error: "Invalid password" });
    const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token });
};
exports.login = login;
