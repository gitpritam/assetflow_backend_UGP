import asyncHandler from "../../shared/utils/asyncHandler.js";
import CustomError from "../../shared/utils/CustomError.js";
import validateSchema from "../../shared/utils/validateSchema.js";
import AssetCategoryModel from "../assetCategory/assetCategory.model.js";
import AssetModel from "./asset.model.js";
import AssetValidationSchema, {
  UpdateAssetValidationSchema,
} from "./asset.validation.js";

const ensureCategoryExists = async (categoryId) => {
  const category = await AssetCategoryModel.findById(categoryId);
  if (!category) {
    throw new CustomError("Asset category not found.", 404);
  }
};

export const createAsset = asyncHandler(async (req, res, next) => {
  const data = validateSchema(AssetValidationSchema, req.body || {});

  await ensureCategoryExists(data.categoryId);

  if (data.serialNumber) {
    const existingSerial = await AssetModel.findOne({
      serialNumber: data.serialNumber,
    });
    if (existingSerial) {
      return next(
        new CustomError("Asset with this serial number already exists", 409),
      );
    }
  }

  const newAsset = await AssetModel.create(data);
  if (!newAsset) {
    return next(new CustomError("Asset not created successfully", 400));
  }

  const populatedAsset = await newAsset.populate("categoryId", "name status");

  return res.status(201).json({
    message: "Asset created successfully",
    data: populatedAsset,
  });
});

export const getAssets = asyncHandler(async (req, res, next) => {
  const { page, limit, sort, search, categoryId, status, condition } =
    req.query;

  const pageNumber = parseInt(page) || 1;
  const pageSize = parseInt(limit) || 10;
  const skip = (pageNumber - 1) * pageSize;

  const filter = {};
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { brand: { $regex: search, $options: "i" } },
      { model: { $regex: search, $options: "i" } },
      { serialNumber: { $regex: search, $options: "i" } },
    ];
  }
  if (categoryId) filter.categoryId = categoryId;
  if (status) filter.status = status;
  if (condition) filter.condition = condition;

  const [assets, total] = await Promise.all([
    AssetModel.find(filter)
      .populate("categoryId", "name status") //joining
      .limit(pageSize)
      .skip(skip)
      .sort(sort || "-createdAt"),
    AssetModel.countDocuments(filter),
  ]);

  if (!assets || assets.length === 0) {
    return next(new CustomError("No assets found.", 404));
  }

  return res.status(200).json({
    message: "Assets fetched successfully",
    data: assets,
    pagination: {
      total,
      page: pageNumber,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
  });
});

export const getAsset = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const asset = await AssetModel.findById(id).populate(
    "categoryId",
    "name status",
  );

  if (!asset) {
    return next(new CustomError("Asset not found.", 404));
  }

  return res.status(200).json({
    message: "Asset fetched successfully",
    data: asset,
  });
});

export const updateAsset = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const payload = validateSchema(UpdateAssetValidationSchema, req.body || {});

  if (payload.categoryId !== undefined) {
    await ensureCategoryExists(payload.categoryId);
  }

  if (payload.serialNumber !== undefined) {
    const existingSerial = await AssetModel.findOne({
      _id: { $ne: id },
      serialNumber: payload.serialNumber,
    });
    if (existingSerial) {
      return next(
        new CustomError("Asset with this serial number already exists", 409),
      );
    }
  }

  const updatedAsset = await AssetModel.findByIdAndUpdate(
    id,
    { $set: payload },
    { new: true, runValidators: true },
  ).populate("categoryId", "name status");

  if (!updatedAsset) {
    return next(new CustomError("Asset not found.", 404));
  }

  return res.status(200).json({
    message: "Asset updated successfully",
    data: updatedAsset,
  });
});

export const deleteAsset = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const asset = await AssetModel.findByIdAndDelete(id);

  if (!asset) {
    return next(new CustomError("Asset not found.", 404));
  }

  return res.status(200).json({
    message: "Asset deleted successfully",
    data: asset,
  });
});
