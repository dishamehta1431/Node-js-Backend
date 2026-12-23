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
  designation: {
    type: String,
    require: true,
    enum: ["HR", "Manager", "Developer", "Designer", "Employee"],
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

const employeeModel = mongoose.model("employee", employeeSchema);

export default employeeModel;
