"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookRouter = void 0;
const express_1 = __importDefault(require("express"));
const bookcontroller_1 = require("../controller/bookcontroller");
// import { getBooks, createBook } from "../controller/bookController";
exports.bookRouter = express_1.default.Router();
// router.get("/", getBooks);
exports.bookRouter.post("/createBook/:id", bookcontroller_1.createBook);
exports.default = exports.bookRouter;
//# sourceMappingURL=bookRouter.js.map