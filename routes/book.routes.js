import { Router } from "express";
import { createStaff, getStaff } from "../controller/book.controller.js";

const staffRouter = new Router();

staffRouter.post("/", createStaff);
staffRouter.get("/", getStaff);

export default staffRouter;
