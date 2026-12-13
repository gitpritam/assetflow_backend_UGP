import { Router } from "express";
import {
  createAssetCategory,
  deleteAssetCategory,
  getAssetCategories,
  getAssetCategory,
  updateAssetCategory,
} from "./assetCategory.controller.js";

const assetCategoryRouter = Router();

assetCategoryRouter.post("/", createAssetCategory);
assetCategoryRouter.get("/", getAssetCategories);
assetCategoryRouter.get("/:id", getAssetCategory);
assetCategoryRouter.patch("/:id", updateAssetCategory);
assetCategoryRouter.delete("/:id", deleteAssetCategory);

export default assetCategoryRouter;
