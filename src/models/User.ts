import { DataTypes } from "sequelize";
import { db } from "../config/db";

export const User = db.define("User", {
  id: { type: DataTypes.STRING, primaryKey: true },
  email: { type: DataTypes.STRING, unique: true },
  password: DataTypes.STRING,
  role: DataTypes.STRING,
  status: { type: DataTypes.STRING, defaultValue: "active" }
});
