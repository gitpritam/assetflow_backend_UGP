import asyncHandler from "../../shared/utils/asyncHandler.js";
import CustomError from "../../shared/utils/CustomError.js";
import validateSchema from "../../shared/utils/validateSchema.js";
import DepartmentModel from "./department.model.js";
import DepartmentValidationSchema, {
  UpdateDepartmentValidationSchema,
} from "./department.validation.js";

export const createDepartment = asyncHandler(async (req, res, next) => {
  const data = validateSchema(DepartmentValidationSchema, req.body || {});

  const existingDepartment = await DepartmentModel.findOne({
    $or: [{ name: data.name }, { code: data.code }],
  });

  if (existingDepartment) {
    return next(
      new CustomError("Department with this name or code already exists", 409),
    );
  }

  const newDepartment = await DepartmentModel.create(data);
  if (!newDepartment) {
    return next(new CustomError("Department not created successfully", 400));
  }

  return res.status(201).json({
    message: "Department created successfully",
    data: newDepartment,
  });
});

export const getDepartments = asyncHandler(async (req, res, next) => {
  const { page, limit, sort, search, status } = req.query;

  const pageNumber = parseInt(page) || 1;
  const pageSize = parseInt(limit) || 10;
  const skip = (pageNumber - 1) * pageSize;

  const filter = {};
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { code: { $regex: search, $options: "i" } },
    ];
  }
  if (status !== undefined) {
    filter.status = status === "true";
  }

  const [departments, total] = await Promise.all([
    DepartmentModel.find(filter)
      .limit(pageSize)
      .skip(skip)
      .sort(sort || "name"),
    DepartmentModel.countDocuments(filter),
  ]);

  if (!departments || departments.length === 0) {
    return next(new CustomError("No departments found.", 404));
  }

  return res.status(200).json({
    message: "Departments fetched successfully",
    data: departments,
    pagination: {
      total,
      page: pageNumber,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
  });
});

export const getDepartment = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const department = await DepartmentModel.findById(id);

  if (!department) {
    return next(new CustomError("Department not found.", 404));
  }

  return res.status(200).json({
    message: "Department fetched successfully",
    data: department,
  });
});

export const updateDepartment = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const payload = validateSchema(
    UpdateDepartmentValidationSchema,
    req.body || {},
  );

  const duplicateFilter = [];
  if (payload.name !== undefined) duplicateFilter.push({ name: payload.name });
  if (payload.code !== undefined) duplicateFilter.push({ code: payload.code });

  if (duplicateFilter.length > 0) {
    const existing = await DepartmentModel.findOne({
      _id: { $ne: id },
      $or: duplicateFilter,
    });
    if (existing) {
      return next(
        new CustomError(
          "Department with this name or code already exists",
          409,
        ),
      );
    }
  }

  const updatedDepartment = await DepartmentModel.findByIdAndUpdate(
    id,
    { $set: payload },
    { new: true, runValidators: true },
  );

  if (!updatedDepartment) {
    return next(new CustomError("Department not found.", 404));
  }

  return res.status(200).json({
    message: "Department updated successfully",
    data: updatedDepartment,
  });
});

export const deleteDepartment = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const department = await DepartmentModel.findByIdAndDelete(id);

  if (!department) {
    return next(new CustomError("Department not found.", 404));
  }

  return res.status(200).json({
    message: "Department deleted successfully",
    data: department,
  });
});
