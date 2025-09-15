"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectedDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
require("dotenv/config");
// import dotenv from "dotenv"
// dotenv.config()
const connectedDB = async () => {
    const MONGODB_URL = process.env.MONGODB_URL;
    if (!MONGODB_URL) {
        console.error("Missing MONGODB_URL in .env");
        throw new Error("Missing MONGODB_URL");
    }
    try {
        await mongoose_1.default.connect(MONGODB_URL);
        console.log("Connected to DB");
    }
    catch (err) {
        console.error("An error occurred", err);
        throw err;
    }
};
exports.connectedDB = connectedDB;
exports.default = exports.connectedDB;
//# sourceMappingURL=database.js.map