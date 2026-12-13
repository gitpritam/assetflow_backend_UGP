import asyncHandler from "../../shared/utils/asyncHandler.js";
import CustomError from "../../shared/utils/CustomError.js";
import validateSchema from "../../shared/utils/validateSchema.js";
import VendorModel from "./vendor.model.js";
import VendorValidationSchema, {
  UpdateVendorValidationSchema,
} from "./vendor.validation.js";

export const createVendor = asyncHandler(async (req, res, next) => {
  const data = validateSchema(VendorValidationSchema, req.body || {});

  const duplicateChecks = [
    { name: data.name },
    { contactNumber: data.contactNumber },
  ];
  if (data.email) duplicateChecks.push({ email: data.email });

  const existingVendor = await VendorModel.findOne({ $or: duplicateChecks });

  if (existingVendor) {
    return next(
      new CustomError(
        "Vendor with this name, contact number, or email already exists",
        409,
      ),
    );
  }

  const newVendor = await VendorModel.create(data);
  if (!newVendor) {
    return next(new CustomError("Vendor not created successfully", 400));
  }

  return res.status(201).json({
    message: "Vendor created successfully",
    data: newVendor,
  });
});

export const getVendors = asyncHandler(async (req, res, next) => {
  const { page, limit, sort, search, status } = req.query;

  const pageNumber = parseInt(page) || 1;
  const pageSize = parseInt(limit) || 10;
  const skip = (pageNumber - 1) * pageSize;

  const filter = {};
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { contactPersonName: { $regex: search, $options: "i" } },
      { contactNumber: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }
  if (status !== undefined) {
    filter.status = status === "true";
  }

  const [vendors, total] = await Promise.all([
    VendorModel.find(filter)
      .limit(pageSize)
      .skip(skip)
      .sort(sort || "name"),
    VendorModel.countDocuments(filter),
  ]);

  if (!vendors || vendors.length === 0) {
    return next(new CustomError("No vendors found.", 404));
  }

  return res.status(200).json({
    message: "Vendors fetched successfully",
    data: vendors,
    pagination: {
      total,
      page: pageNumber,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
  });
});

export const getVendor = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const vendor = await VendorModel.findById(id);

  if (!vendor) {
    return next(new CustomError("Vendor not found.", 404));
  }

  return res.status(200).json({
    message: "Vendor fetched successfully",
    data: vendor,
  });
});

export const updateVendor = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const payload = validateSchema(UpdateVendorValidationSchema, req.body || {});

  const duplicateChecks = [];
  if (payload.name !== undefined) duplicateChecks.push({ name: payload.name });
  if (payload.contactNumber !== undefined) {
    duplicateChecks.push({ contactNumber: payload.contactNumber });
  }
  if (payload.email !== undefined)
    duplicateChecks.push({ email: payload.email });

  if (duplicateChecks.length > 0) {
    const existing = await VendorModel.findOne({
      _id: { $ne: id },
      $or: duplicateChecks,
    });
    if (existing) {
      return next(
        new CustomError(
          "Vendor with this name, contact number, or email already exists",
          409,
        ),
      );
    }
  }

  const updatedVendor = await VendorModel.findByIdAndUpdate(
    id,
    { $set: payload },
    { new: true, runValidators: true },
  );

  if (!updatedVendor) {
    return next(new CustomError("Vendor not found.", 404));
  }

  return res.status(200).json({
    message: "Vendor updated successfully",
    data: updatedVendor,
  });
});

export const deleteVendor = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const vendor = await VendorModel.findByIdAndDelete(id);

  if (!vendor) {
    return next(new CustomError("Vendor not found.", 404));
  }

  return res.status(200).json({
    message: "Vendor deleted successfully",
    data: vendor,
  });
});
