import mongoose from "mongoose";
import { ASSET_CONDITION, ASSET_STATUS } from "./asset.constant.js";

const assetSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AssetCategories",
      required: true,
    },
    brand: { type: String, trim: true },
    model: { type: String, trim: true },
    serialNumber: { type: String, trim: true, unique: true, sparse: true },
    purchaseDate: { type: Date },
    purchasePrice: { type: Number, min: 0 },
    warrantyStartDate: { type: Date },
    warrantyEndDate: { type: Date },
    description: { type: String, trim: true },
    status: {
      type: String,
      enum: ASSET_STATUS,
      default: "AVAILABLE",
      required: true,
    },
    condition: {
      type: String,
      enum: ASSET_CONDITION,
      default: "NEW",
      required: true,
    },
  },
  { timestamps: true },
);

const AssetModel = mongoose.model("Assets", assetSchema);

export default AssetModel;
