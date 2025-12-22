import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 as uuid } from "uuid";
import { User } from "../models/User";

export const register = async (req: Request, res: Response) => {
  const { email, password, role } = req.body;

  const exists = await User.findOne({ where: { email } });
  if (exists) return res.status(400).json({ error: "Email already exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    id: uuid(),
    email,
    password: hashed,
    role
  });

  res.json({ success: true, user });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(404).json({ error: "User not found" });

  const match = await bcrypt.compare(password, (user as any).password);
  if (!match) return res.status(401).json({ error: "Invalid password" });

  const token = jwt.sign(
    { id: (user as any).id, role: (user as any).role },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" }
  );

  res.json({ token });
};
