import { Router } from "express";
import { createEmployee, getEmployee } from "./employee.controller.js";
import storage from "../../config/multer.config.js";
import multer from "multer";
import EMPLOYEE_ROLE from "./employee.constant.js";
import { authenticate, authorize } from "../../middleware/auth.middleware.js";
import employeeValidationSchema from "./employee.validation.js";
import validate from "../../middleware/validate.middleware.js";

const upload = multer({
  storage: storage,
  limits: { fileSize: 1 * 1024 * 1024 }, // 1MB
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = [
      "image/jpg",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error(
          "Invalid file type. Only JPG, JPEG, PNG, and WEBP are allowed.",
        ),
      );
    }
  },
});

const EmployeeRouter = Router();

EmployeeRouter.post(
  "/",
  upload.single("avatar"),
  authenticate,
  authorize([EMPLOYEE_ROLE[0]]),
  validate({ body: employeeValidationSchema }),
  createEmployee,
);
EmployeeRouter.get("/:id", getEmployee);

export default EmployeeRouter;
