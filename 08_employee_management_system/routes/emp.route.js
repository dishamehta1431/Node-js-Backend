import express from "express";
import empController from "../controller/emp.controller.js";

const router = express.Router();

router.post("/register", empController.register);

export default router;
