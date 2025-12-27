"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const db_1 = require("./config/db");
const PORT = process.env.PORT || 5000;
db_1.db.sync().then(() => {
    console.log(" Database synced");
    app_1.default.listen(PORT, () => console.log(` SmartLegit running on ${PORT}`));
});
