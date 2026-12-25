import mongoose from "mongoose";
import employeeModel from "../model/emp.model.js";
import HttpError from "../middleware/HttpError.js";

const register = async (req, res, next) => {
  try {
    const { name, email, salary, designation, phoneNumber } = req.body;

    const newEmployee = new employeeModel({
      name,
      empID: new Date().getTime(),
      email,
      salary,
      designation,
      phoneNumber,
    });

    if (!newEmployee) {
      return next(new HttpError(400, "failed to add employee"));
    }

    await newEmployee.save();

    res.status(201).json({
      success: true,
      message: "employee added successfully",
      newEmployee,
    });
  } catch (error) {
    next(new HttpError(500, error.message));
  }
};

const allEmployee = async (req, res, next) => {
  try {
    const empList = await employeeModel.find({});

    if (empList.length === 0) {
      return next(new HttpError(404, "employee data not found"));
    }

    res.status(200).json({
      success: true,
      message: "employee data found sucessfully",
      empList,
    });
  } catch (error) {
    next(new HttpError(500, error.message));
  }
};
export default { register, allEmployee };
