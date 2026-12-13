import { Router } from "express";
import {
  createAsset,
  deleteAsset,
  getAsset,
  getAssets,
  updateAsset,
} from "./asset.controller.js";

const assetRouter = Router();

assetRouter.post("/", createAsset);
assetRouter.get("/", getAssets);
assetRouter.get("/:id", getAsset);
assetRouter.patch("/:id", updateAsset);
assetRouter.delete("/:id", deleteAsset);

export default assetRouter;
