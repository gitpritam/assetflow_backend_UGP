import mongoose, { Schema } from "mongoose";
import EMPLOYEE_ROLE from "./employee.constant.js";

const employeeSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, "Name must be at least 3 characters long"],
      maxLength: [50, "Name must be at most 50 characters long"],
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    password: { type: String, required: true },
    avatarUrl: { type: String, trim: true },
    role: {
      type: String,
      enum: EMPLOYEE_ROLE,
      default: "EMPLOYEE",
      required: true,
    },
  },
  { timestamps: true },
);

const EmployeeModel = mongoose.model("Employees", employeeSchema);

export default EmployeeModel;
