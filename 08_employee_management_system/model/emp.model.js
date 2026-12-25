import mongoose from "mongoose";

const employeeSchema = mongoose.Schema({
  name: {
    type: String,
    require: true,
    trim: true,
  },
  empID: {
    type: String,
    require: true,
    unique: true,
  },
  email: {
    type: String,
    require: true,
    unique: true,
  },
  salary: {
    type: Number,
    require: true,
  },
  designation: {
    type: String,
    require: true,
    enum: ["HR", "Manager", "Developer", "Designer", "Employee"],
    default: "Employee",
  },
  phoneNumber: {
    type: Number,
    require: true,
    unique: true,
    minlength: 10,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

const employeeModel = mongoose.model("employees", employeeSchema);

export default employeeModel;
