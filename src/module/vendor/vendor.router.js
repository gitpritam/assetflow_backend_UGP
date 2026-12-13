import { Router } from "express";
import {
  createVendor,
  deleteVendor,
  getVendor,
  getVendors,
  updateVendor,
} from "./vendor.controller.js";

const vendorRouter = Router();

vendorRouter.post("/", createVendor);
vendorRouter.get("/", getVendors);
vendorRouter.get("/:id", getVendor);
vendorRouter.patch("/:id", updateVendor);
vendorRouter.delete("/:id", deleteVendor);

export default vendorRouter;
