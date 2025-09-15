"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUser = exports.loginUser = exports.registerUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const userModel_1 = require("../model/userModel");
const generate_1 = __importDefault(require("../utils/generate"));
const registerUser = async (req, res) => {
    try {
        const { name, email, password, phoneNo } = req.body;
        if (!name || !email || !password || !phoneNo) {
            res.status(400).json({ message: "Please provide all required fields: name, email, password, and phone number." });
            return;
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        const user = new userModel_1.userModel({
            name,
            email,
            password: hashedPassword,
            phoneNo,
            // isLogin: false
        });
        await user.save();
        res.status(201).json({ message: "User created successfully", data: user });
    }
    catch (err) {
        res.status(500).json({ message: "An error occurred", err });
    }
};
exports.registerUser = registerUser;
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            res.status(400).json({ error: "Please provide both email and password." });
            return;
        }
        const user = await userModel_1.userModel.findOne({ email });
        if (!user) {
            res.status(401).json({ error: "Invalid Credentials" });
            return;
        }
        const isMatch = await bcrypt_1.default.compare(password, user.password);
        if (!isMatch) {
            res.status(401).json({ error: "Invalid Credentials" });
            return;
        }
        user.isLogin = true;
        await user.save();
        const token = (0, generate_1.default)(String(user._id), user.role);
        res.status(200).json({
            message: "User Loggeedin successfully",
            id: user._id, name: user.name,
            email: user.email, isLogin: user.isLogin,
            token
            // data: user
        });
    }
    catch (err) {
        res.status(500).json({ message: "Failed to login", err });
        console.log(err);
    }
};
exports.loginUser = loginUser;
const getUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await userModel_1.userModel.findById(id).populate('books');
        if (!user) {
            res.status(404).json({ message: "User not found" });
            return;
        }
        res.status(200).json({ message: "User gotten successfully", data: user });
    }
    catch (err) {
        res.status(500).json({ message: "An error occurred", err });
    }
};
exports.getUser = getUser;
// import { Request, Response } from "express"
// import bcrypt from "bcrypt"
// import { IUser, userModel } from "../model/userModel"
// export const registerUser = async (req: Request, res: Response): Promise<void> => {
//     try {
//         // const {}
//         const user = new userModel(req.body)
//         user.save()
//         res.status(201).json({ message: "User created successfully", data: user })
//     }
//     catch (err: any) {
//         res.status(500).json({ message: "An error occurred", err })
//     }
// }
//   res.status(409).json({ message: "Email or phone number already exists." });
// } else {
//   res.status(500).json({ message: "An error occurred", error: err.message });
// }
//# sourceMappingURL=userController.js.map