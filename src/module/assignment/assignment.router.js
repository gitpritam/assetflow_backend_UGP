import { Router } from "express";
import { createAssignment, getAssignement } from "./assignment.controller.js";

const AssignmentRouter = Router();

AssignmentRouter.post("/", createAssignment);
AssignmentRouter.get("/:id", getAssignement);

export default AssignmentRouter;
