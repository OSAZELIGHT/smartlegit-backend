import { Request, Response } from "express";
import { User } from "../models/User";
import { WorkerProfile } from "../models/WorkerProfile";
import { v4 as uuid } from "uuid";

export const createWorkerProfile = async (req: Request, res: Response) => {
  const userId = (req as any).user?.id;

  const profile = await WorkerProfile.create({
    id: uuid(),
    userId,
    ...req.body
  });

  return res.json(profile);
};

export const uploadPassport = async (req: Request, res: Response) => {
  const userId = (req as any).user?.id;
  const file = (req as any).file;

  if (!file) return res.status(400).json({ error: "No image uploaded" });

  const profile = await WorkerProfile.update(
    { passportImage: file.filename },
    { where: { userId } }
  );

  return res.json({ updated: true });
};

export const getMyWorkerProfile = async (req: Request, res: Response) => {
  const userId = (req as any).user?.id;

  const profile = await WorkerProfile.findOne({
    where: { userId }
  });

  return res.json(profile);
};
