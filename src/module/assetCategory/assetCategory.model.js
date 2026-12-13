import mongoose from "mongoose";

const assetCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    status: { type: Boolean, default: true, required: true },
  },
  { timestamps: true },
);

const AssetCategoryModel = mongoose.model(
  "AssetCategories",
  assetCategorySchema,
);

export default AssetCategoryModel;
