"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const express_1 = __importDefault(require("express"));
const userController_1 = require("../controller/userController");
const auth_1 = require("../middleware/auth");
exports.userRouter = express_1.default.Router();
// router.get("/", getUsers);
// router.get("/:id", getUser);
exports.userRouter.post("/create", userController_1.registerUser);
exports.userRouter.post("/login", userController_1.loginUser);
exports.userRouter.get("/getUser/:id", auth_1.protect, userController_1.getUser);
exports.default = exports.userRouter;
//# sourceMappingURL=userRouter.js.map