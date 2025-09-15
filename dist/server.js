"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
require("dotenv/config");
const database_1 = require("./config/database");
const adminRouter_1 = require("./routes/adminRouter");
const userRouter_1 = require("./routes/userRouter");
const bookRouter_1 = __importDefault(require("./routes/bookRouter"));
const app = (0, express_1.default)();
const PORT = process.env.PORT;
app.use(express_1.default.json());
(0, database_1.connectedDB)();
app.use("/api/books", bookRouter_1.default);
app.use("/api/users", userRouter_1.userRouter);
app.use("/api/admins", adminRouter_1.AdminRouter);
app.listen(PORT, () => {
    console.log(`Server is here on http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map