import { Router } from "express";
import { createStaff, getStaff } from "../controller/student.controller.js";

const staffRouter = new Router();

staffRouter.post("/", createStaff);
staffRouter.get("/", getStaff);

export default staffRouter;
