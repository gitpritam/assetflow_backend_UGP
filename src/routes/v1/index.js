import { Router } from "express";
import assetRouter from "../../module/asset/asset.router.js";
import assetCategoryRouter from "../../module/assetCategory/assetCategory.router.js";
import departmentRouter from "../../module/department/department.router.js";
import designationRouter from "../../module/designation/designation.router.js";
import vendorRouter from "../../module/vendor/vendor.router.js";
import EmployeeRouter from "../../module/employee/employee.router.js";
import AuthRouter from "../../module/auth/auth.router.js";
import AssignmentRouter from "../../module/assignment/assignment.router.js";

const v1Router = Router();
//all module router will be added to this section
// localhost:5000/api/v1/designation
v1Router.use("/auth", AuthRouter);
v1Router.use("/designation", designationRouter);
v1Router.use("/department", departmentRouter);
v1Router.use("/asset-category", assetCategoryRouter);
v1Router.use("/asset", assetRouter);
v1Router.use("/vendor", vendorRouter);
v1Router.use("/employee", EmployeeRouter);
v1Router.use("/assignment", AssignmentRouter);
export default v1Router;
