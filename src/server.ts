import express, { Express, Request, Response } from "express";
import "dotenv/config";
import { connectedDB } from "./config/database";
import { AdminRouter } from "./routes/adminRouter";
import {userRouter} from "./routes/userRouter";
import bookRouter from "./routes/bookRouter";



const app: Express = express();
const PORT = process.env.PORT;
app.use(express.json());
connectedDB();

app.use("/api", bookRouter);
app.use("/api", userRouter);
app.use("/api", AdminRouter);

app.listen(PORT, () => {
  console.log(`Server is here on http://localhost:${PORT}`);
});