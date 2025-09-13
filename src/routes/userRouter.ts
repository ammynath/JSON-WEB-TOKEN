
import express from "express";
import { getUser, loginUser, registerUser } from "../controller/userController";
import { protect } from "../middleware/auth";

export const userRouter = express.Router();
// router.get("/", getUsers);
// router.get("/:id", getUser);
userRouter.post("/create", registerUser);
userRouter.post("/login", loginUser)
userRouter.get("/getUser/:id", protect, getUser)


export default userRouter;
