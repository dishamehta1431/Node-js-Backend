import express from "express";
import empController from "../controller/emp.controller.js";
import validate from "../middleware/validate.js";
import registerSchema from "../validation/registerSchema.js";
import employeeSchema from "../validation/registerSchema.js";

const router = express.Router();

router.post("/register", validate(registerSchema), empController.register);

router.get("/empList", empController.allEmployee);

export default router;
