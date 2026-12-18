import studentModel from "../model/student.model.js";

import HttpError from "../middleware/HttpError.js";

const registerStudent = async (req, res, next) => {
  try {
    const { firstName, lastName, email, course, phoneNumber } = req.body;

    const student = {
      firstName,
      lastName,
      email,
      grID: new Date().getTime(),
      course,
      phoneNumber,
    };

    const newStudent = new studentModel(student);

    await newStudent.save();
    res.status(201).json({
      success: true,
      message: "student added successfully",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const add = async (req, res, next) => {
  try {
    const { firstName, lastName, email, course, phoneNumber } = req.body;

    const newStudent = await studentModel.create({
      firstName,
      lastName,
      email,
      grId: new Date().getTime(),
      course,
      phoneNumber,
    });

    res.status(201).json({
      success: true,
      message: "student added successfully ",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const allStudents = async (req, res, next) => {
  try {
    const studentList = await studentModel.find({});

    if (studentList.length === 0) {
      next(new HttpError("student data not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "student fetch successfullt",
      studentList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const getStudentById = async (req, res, next) => {
  try {
    const id = req.params.id;

    const student = await studentModel.findById(id);

    if (!student) {
      return next(new HttpError("student not found with this id", 404));
    }

    res.status(200).json({ success: true, message: "student found", student });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const deleteStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deleteStudent = await studentModel.findByIdAndDelete(id);

    console.log("deleted", deleteStudent);

    if (!deleteStudent) {
      return next(new HttpError("failed to delete student with this id", 400));
    }

    res
      .status(200)
      .json({ success: true, message: "student with this id deleted" });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const deleteAll = async (req, res, next) => {
  try {
    await studentModel.deleteMany({});

    res.status(200).json({ success: true, message: "student list deleted" });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    const updateStudent = await studentModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updateStudent) {
      return next(
        new HttpError("failed to update student data with this id", 400),
      );
    }

    res
      .status(200)
      .json({ success: true, message: "student updated", updateStudent });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const manualUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;

    const studentUpdate = await studentModel.findById(id);

    if (!studentUpdate) {
      return next(new HttpError("student not found with this id", 404));
    }

    const update = Object.keys(req.body);

    const allowedField = [
      "firstName",
      "lastName",
      "email",
      "course",
      "phoneNumber",
    ];

    const isValidUpdates = update.every((update) =>
      allowedField.includes(update),
    );

    if (!isValidUpdates) {
      return next(new HttpError("only allowed field can be update", 400));
    }

    updateStudent.forEach((update) => {
      studentUpdate[update] = req.body[update];
    });

    await studentUpdate.save();

    res.status(200).json({
      success: true,
      message: "student data updated successfully",
      studentUpdate,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

export default {
  registerStudent,
  add,
  allStudents,
  getStudentById,
  deleteStudentById,
  deleteAll,
  updateStudent,
  manualUpdate,
};
