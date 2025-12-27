"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyWorkerProfile = exports.uploadPassport = exports.createWorkerProfile = void 0;
const WorkerProfile_1 = require("../models/WorkerProfile");
const uuid_1 = require("uuid");
const createWorkerProfile = async (req, res) => {
    const userId = req.user?.id;
    const profile = await WorkerProfile_1.WorkerProfile.create({
        id: (0, uuid_1.v4)(),
        userId,
        ...req.body
    });
    return res.json(profile);
};
exports.createWorkerProfile = createWorkerProfile;
const uploadPassport = async (req, res) => {
    const userId = req.user?.id;
    const file = req.file;
    if (!file)
        return res.status(400).json({ error: "No image uploaded" });
    const profile = await WorkerProfile_1.WorkerProfile.update({ passportImage: file.filename }, { where: { userId } });
    return res.json({ updated: true });
};
exports.uploadPassport = uploadPassport;
const getMyWorkerProfile = async (req, res) => {
    const userId = req.user?.id;
    const profile = await WorkerProfile_1.WorkerProfile.findOne({
        where: { userId }
    });
    return res.json(profile);
};
exports.getMyWorkerProfile = getMyWorkerProfile;
