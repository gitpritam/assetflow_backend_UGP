import asyncHandler from "../../shared/utils/asyncHandler.js";
import CustomError from "../../shared/utils/CustomError.js";
import { hashPassword } from "../../shared/utils/password.js";
import EmployeeModel from "./employee.model.js";
import fs from "fs";

const createEmployee = asyncHandler(async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    console.log(req.body);
    let avatarUrl;
    if (req.file) {
      avatarUrl = req.file.path; // Assuming you want to store the file path in avatarUrl
    }

    const existingEmployee = await EmployeeModel.findOne({ email });
    if (existingEmployee) {
      return next(
        new CustomError("Employee with this email already exists", 409),
      );
    }

    const hashedPassword = await hashPassword(password);

    let payload = { name, email, password: hashedPassword, role };

    if (avatarUrl) {
      payload.avatarUrl = avatarUrl;
    }
    console.log(payload);
    const newEmployee = await EmployeeModel.create(payload);
    if (!newEmployee) {
      return next(new CustomError("Failed to create employee", 400));
    }

    res.status(201).json({
      success: true,
      data: newEmployee,
    });
  } catch (error) {
    //delete the uploaded file if any error occurs
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) {
          console.error("Error deleting the uploaded file:", err);
        }
      });
    }
    next(error);
  }
});

const getEmployee = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const employee = await EmployeeModel.findById(id);

  if (!employee) {
    return next(new CustomError("Employee not found", 404));
  }

  res.status(200).json({
    success: true,
    data: employee,
  });
});

export { createEmployee, getEmployee };
