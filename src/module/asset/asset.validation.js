import z from "zod";
import { ASSET_CONDITION, ASSET_STATUS } from "./asset.constant.js";

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

const optionalTrimmedString = (max, label) =>
  z
    .string()
    .trim()
    .max(max, { message: `${label} must be at most ${max} characters long` })
    .transform((val) => (val === "" ? undefined : val))
    .optional();

const baseAssetFields = {
  name: z
    .string()
    .trim()
    .min(2, { message: "Asset name must be at least 2 characters long" })
    .max(100, { message: "Asset name must be at most 100 characters long" }),
  categoryId: z
    .string()
    .trim()
    .regex(objectIdRegex, { message: "Invalid categoryId format" }),
  brand: optionalTrimmedString(50, "Brand"),
  model: optionalTrimmedString(50, "Model"),
  serialNumber: optionalTrimmedString(100, "Serial number"),
  purchaseDate: z.coerce.date({ message: "Invalid purchase date" }).optional(),
  purchasePrice: z.coerce
    .number({ message: "Purchase price must be a valid number" })
    .min(0, { message: "Purchase price cannot be negative" })
    .optional(),
  warrantyStartDate: z.coerce
    .date({ message: "Invalid warranty start date" })
    .optional(),
  warrantyEndDate: z.coerce
    .date({ message: "Invalid warranty end date" })
    .optional(),
  description: optionalTrimmedString(500, "Description"),
};

const validateWarrantyRange = (data) => {
  if (data.warrantyStartDate && data.warrantyEndDate) {
    return data.warrantyEndDate >= data.warrantyStartDate;
  }
  return true;
};

export const AssetValidationSchema = z
  .object({
    ...baseAssetFields,
    status: z.enum(ASSET_STATUS).default("AVAILABLE"),
    condition: z.enum(ASSET_CONDITION).default("NEW"),
  })
  .refine(validateWarrantyRange, {
    message: "Warranty end date must be on or after warranty start date",
    path: ["warrantyEndDate"],
  });

export const UpdateAssetValidationSchema = z
  .object({
    name: baseAssetFields.name.optional(),
    categoryId: baseAssetFields.categoryId.optional(),
    brand: baseAssetFields.brand,
    model: baseAssetFields.model,
    serialNumber: baseAssetFields.serialNumber,
    purchaseDate: baseAssetFields.purchaseDate,
    purchasePrice: baseAssetFields.purchasePrice,
    warrantyStartDate: baseAssetFields.warrantyStartDate,
    warrantyEndDate: baseAssetFields.warrantyEndDate,
    description: baseAssetFields.description,
    status: z.enum(ASSET_STATUS).optional(),
    condition: z.enum(ASSET_CONDITION).optional(),
  })
  .refine((data) => Object.values(data).some((val) => val !== undefined), {
    message: "At least one field must be provided for update",
  })
  .refine(validateWarrantyRange, {
    message: "Warranty end date must be on or after warranty start date",
    path: ["warrantyEndDate"],
  });

export default AssetValidationSchema;
