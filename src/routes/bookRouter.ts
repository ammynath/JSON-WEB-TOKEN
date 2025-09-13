
import express from "express";
import { createBook } from "../controller/bookcontroller";
// import { getBooks, createBook } from "../controller/bookController";

 export const bookRouter = express.Router();
// router.get("/", getBooks);
bookRouter.post("/createBook/:id", createBook);

export default bookRouter
