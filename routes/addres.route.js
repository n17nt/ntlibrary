import { Router } from "express";
import {
  createStaff,
  getAddreswithStaff,
  getStaff,
} from "../controller/address.controller.js";

const router = new Router();

router.post("/", createStaff);
router.get("/", getStaff);
router.get("/staff", getAddreswithStaff);

export default router;
