import asyncHandler from "../../shared/utils/asyncHandler.js";
import CustomError from "../../shared/utils/CustomError.js";
import { createAccessToken } from "../../shared/utils/jwt.js";
import { comparePassword } from "../../shared/utils/password.js";
import EmployeeModel from "../employee/employee.model.js";

const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new CustomError("Please provide email and password", 400));
  }
  console.log("Login request received with email:", email, password);
  const existingEmployee = await EmployeeModel.findOne({ email });
  if (!existingEmployee) {
    return next(new CustomError("Invalid email or password", 401));
  }
  console.log("Existing employee found:", existingEmployee);
  //check password

  const isPasswordValid = await comparePassword(
    password,
    existingEmployee.password,
  );

  console.log("Password is valid", isPasswordValid);
  if (!isPasswordValid) {
    return next(new CustomError("Invalid email or password", 401));
  }

  const jwtPayload = {
    id: existingEmployee._id,
    email: existingEmployee.email,
    role: existingEmployee.role,
  };

  //generate JWT token
  const accessToken = createAccessToken(
    jwtPayload,
    process.env.JWT_SECRET,
    process.env.JWT_EXPIRES_IN,
  );
  console.log("Access token generated:", accessToken);
  //setup the cookie
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.ENVIRONMENT === "production",
    sameSite: process.env.ENVIRONMENT === "production" ? "None" : "Lax",
    maxAge: 1000 * 60 * 60 * 24 * 7,
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      accessToken,
      existingEmployee,
    },
  });
});

const logout = asyncHandler(async (req, res, next) => {
  res.cookie("accessToken", "", {
    httpOnly: true,
    secure: process.env.ENVIRONMENT === "production",
    sameSite: process.env.ENVIRONMENT === "production" ? "None" : "Lax",
    maxAge: 0,
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
});
export { login, logout };
