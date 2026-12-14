import asyncHandler from "../../shared/utils/asyncHandler.js";
import CustomError from "../../shared/utils/CustomError.js";
import AssetModel from "../asset/asset.model.js";
import { AssetAssignmentModel } from "./assignment.model.js";

const createAssignment = asyncHandler(async (req, res, next) => {
  const { asset, employee, assignDate, remarks, status } = req.body;
  const assignedBy = req.employee.id;

  if (asset) {
    const existingAsset = await AssetModel.findById(asset);
    if (!existingAsset) {
      return next(new CustomError("Asset not found.", 404));
    }
  }

  if (employee) {
    const existingEmployee = await AssetModel.findById(employee);
    if (!existingEmployee) {
      return next(new CustomError("Employee not found.", 404));
    }

    // if (existingEmployee.status === "INACTIVE") {
    //   return next(
    //     new CustomError(
    //       "Employee is inactive and cannot be assigned an asset.",
    //       400,
    //     ),
    //   );
    // }
  }

  const payload = {
    asset,
    employee,
    assignDate: new Date(assignDate),
    status,
    assignedBy: assignedBy,
  };
  if (remarks) payload.remarks = remarks;

  const newAssignment = await AssetAssignmentModel.create(payload);
  if (!newAssignment) {
    return next(new CustomError("Assignment not created successfully", 400));
  }
  res.status(201).json({
    success: true,
    data: newAssignment,
  });
});

const getAssignement = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const assignment = await AssetAssignmentModel.findById(id)
    .populate("asset")
    .populate("employee")
    .populate("assignedBy");

  if (!assignment) {
    return next(new CustomError("Assignment not found.", 404));
  }
  res.status(200).json({
    success: true,
    data: assignment,
  });
});

export { createAssignment, getAssignement };
