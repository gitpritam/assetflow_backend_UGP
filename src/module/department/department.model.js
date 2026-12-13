import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    status: { type: Boolean, default: true, required: true },
  },
  { timestamps: true },
);

const DepartmentModel = mongoose.model("Departments", departmentSchema);

export default DepartmentModel;
