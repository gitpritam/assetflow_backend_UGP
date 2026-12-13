import asyncHandler from "../../shared/utils/asyncHandler.js";
import CustomError from "../../shared/utils/CustomError.js";
import validateSchema from "../../shared/utils/validateSchema.js";
import AssetCategoryModel from "./assetCategory.model.js";
import AssetCategoryValidationSchema, {
  UpdateAssetCategoryValidationSchema,
} from "./assetCategory.validation.js";

export const createAssetCategory = asyncHandler(async (req, res, next) => {
  const data = validateSchema(AssetCategoryValidationSchema, req.body || {});

  const existingCategory = await AssetCategoryModel.findOne({
    name: data.name,
  });

  if (existingCategory) {
    return next(new CustomError("Asset category already exists", 409));
  }

  const newCategory = await AssetCategoryModel.create(data);
  if (!newCategory) {
    return next(
      new CustomError("Asset category not created successfully", 400),
    );
  }

  return res.status(201).json({
    message: "Asset category created successfully",
    data: newCategory,
  });
});

export const getAssetCategories = asyncHandler(async (req, res, next) => {
  const { page, limit, sort, search, status } = req.query;

  const pageNumber = parseInt(page) || 1;
  const pageSize = parseInt(limit) || 10;
  const skip = (pageNumber - 1) * pageSize;

  const filter = {};
  if (search) {
    filter.name = { $regex: search, $options: "i" };
  }
  if (status !== undefined) {
    filter.status = status === "true";
  }

  const [categories, total] = await Promise.all([
    AssetCategoryModel.find(filter)
      .limit(pageSize)
      .skip(skip)
      .sort(sort || "name"),
    AssetCategoryModel.countDocuments(filter),
  ]);

  if (!categories || categories.length === 0) {
    return next(new CustomError("No asset categories found.", 404));
  }

  return res.status(200).json({
    message: "Asset categories fetched successfully",
    data: categories,
    pagination: {
      total,
      page: pageNumber,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
  });
});

export const getAssetCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const category = await AssetCategoryModel.findById(id);

  if (!category) {
    return next(new CustomError("Asset category not found.", 404));
  }

  return res.status(200).json({
    message: "Asset category fetched successfully",
    data: category,
  });
});

export const updateAssetCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const payload = validateSchema(
    UpdateAssetCategoryValidationSchema,
    req.body || {},
  );

  if (payload.name !== undefined) {
    const existing = await AssetCategoryModel.findOne({
      _id: { $ne: id },
      name: payload.name,
    });
    if (existing) {
      return next(new CustomError("Asset category already exists", 409));
    }
  }

  const updatedCategory = await AssetCategoryModel.findByIdAndUpdate(
    id,
    { $set: payload },
    { new: true, runValidators: true },
  );

  if (!updatedCategory) {
    return next(new CustomError("Asset category not found.", 404));
  }

  return res.status(200).json({
    message: "Asset category updated successfully",
    data: updatedCategory,
  });
});

export const deleteAssetCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const category = await AssetCategoryModel.findByIdAndDelete(id);

  if (!category) {
    return next(new CustomError("Asset category not found.", 404));
  }

  return res.status(200).json({
    message: "Asset category deleted successfully",
    data: category,
  });
});
