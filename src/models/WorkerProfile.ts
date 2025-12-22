import { DataTypes } from "sequelize";
import { db } from "../config/db";

export const WorkerProfile = db.define("WorkerProfile", {
  id: { type: DataTypes.STRING, primaryKey: true },
  userId: { type: DataTypes.STRING },
  fullName: DataTypes.STRING,
  businessName: DataTypes.STRING,
  officeAddress: DataTypes.STRING,
  officeLine: DataTypes.STRING,
  cacNumber: DataTypes.STRING,
  nin: DataTypes.STRING,
  passportImage: DataTypes.STRING
});
