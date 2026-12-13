import { Router } from "express";
import {
  createDepartment,
  deleteDepartment,
  getDepartment,
  getDepartments,
  updateDepartment,
} from "./department.controller.js";

const departmentRouter = Router();

departmentRouter.post("/", createDepartment);
departmentRouter.get("/", getDepartments);
departmentRouter.get("/:id", getDepartment);
departmentRouter.patch("/:id", updateDepartment);
departmentRouter.delete("/:id", deleteDepartment);

export default departmentRouter;
