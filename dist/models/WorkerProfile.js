"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkerProfile = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../config/db");
exports.WorkerProfile = db_1.db.define("WorkerProfile", {
    id: { type: sequelize_1.DataTypes.STRING, primaryKey: true },
    userId: { type: sequelize_1.DataTypes.STRING },
    fullName: sequelize_1.DataTypes.STRING,
    businessName: sequelize_1.DataTypes.STRING,
    officeAddress: sequelize_1.DataTypes.STRING,
    officeLine: sequelize_1.DataTypes.STRING,
    cacNumber: sequelize_1.DataTypes.STRING,
    nin: sequelize_1.DataTypes.STRING,
    passportImage: sequelize_1.DataTypes.STRING
});
