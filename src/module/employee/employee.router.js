import { Router } from "express";
import { createEmployee, getEmployee } from "./employee.controller.js";
import storage from "../../config/multer.config.js";
import multer from "multer";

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

EmployeeRouter.post("/", upload.single("avatar"), createEmployee);
EmployeeRouter.get("/:id", getEmployee);

export default EmployeeRouter;
