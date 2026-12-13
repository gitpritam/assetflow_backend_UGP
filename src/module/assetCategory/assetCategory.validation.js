import z from "zod";

const nameSchema = z
  .string()
  .trim()
  .min(2, { message: "Category name must be at least 2 characters long" })
  .max(50, { message: "Category name must be at most 50 characters long" });

export const AssetCategoryValidationSchema = z.object({
  name: nameSchema,
  status: z.boolean().default(true),
});

export const UpdateAssetCategoryValidationSchema = z
  .object({
    name: nameSchema.optional(),
    status: z.boolean().optional(),
  })
  .refine((data) => data.name !== undefined || data.status !== undefined, {
    message: "At least one field (name or status) must be provided for update",
  });

export default AssetCategoryValidationSchema;
