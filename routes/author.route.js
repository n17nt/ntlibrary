import { Router } from "express";
import {
  createStaff,
  getStaff,
  getStaffById,
} from "../controller/author.controller.js";

const staffRouter = new Router();

staffRouter.post("/", createStaff);
staffRouter.get("/", getStaff);
staffRouter.get("/:id", getStaffById);

export default staffRouter;
