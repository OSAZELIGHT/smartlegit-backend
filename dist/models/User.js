"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../config/db");
exports.User = db_1.db.define("User", {
    id: { type: sequelize_1.DataTypes.STRING, primaryKey: true },
    email: { type: sequelize_1.DataTypes.STRING, unique: true },
    password: sequelize_1.DataTypes.STRING,
    role: sequelize_1.DataTypes.STRING,
    status: { type: sequelize_1.DataTypes.STRING, defaultValue: "active" }
});
