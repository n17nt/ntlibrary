import { Router } from "express";
import {
  createStaff,
  getsoldBooksWithPopulate,
  getStaff,
} from "../controller/soldbook.controller.js";

const staffRouter = new Router();

staffRouter.post("/", createStaff);
staffRouter.get("/", getStaff);
staffRouter.get("/popu", getsoldBooksWithPopulate);

export default staffRouter;
