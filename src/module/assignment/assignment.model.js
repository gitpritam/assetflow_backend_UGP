import { model, Schema, Types } from "mongoose";
import { ASSIGNMENT_CONSTANT } from "./assignment.constant.js";

const assignmentSchema = new Schema(
  {
    asset: {
      type: Types.ObjectId,
      ref: "Assets",
      required: true,
    },
    employee: {
      type: Types.ObjectId,
      ref: "Employees",
      required: true,
    },
    assignDate: {
      type: Date,
      default: Date.now,
      required: true,
    },
    returnDate: {
      type: Date,
    },
    assignedBy: {
      type: Types.ObjectId,
      ref: "Employees",
      required: true,
    },
    remarks: {
      type: String,
      trim: true,
      maxLength: [500, "Remarks cannot exceed 500 characters."],
    },
    status: {
      type: String,
      enum: ASSIGNMENT_CONSTANT,
      default: "ASSIGNED",
      required: true,
    },
  },
  { timestamps: true },
);

export const AssetAssignmentModel = model("AssetAssignments", assignmentSchema);
