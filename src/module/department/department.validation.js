import z from "zod";

const nameSchema = z
  .string()
  .trim()
  .min(2, { message: "Department name must be at least 2 characters long" })
  .max(50, { message: "Department name must be at most 50 characters long" });

const codeSchema = z
  .string()
  .trim()
  .min(2, { message: "Department code must be at least 2 characters long" })
  .max(20, { message: "Department code must be at most 20 characters long" })
  .transform((val) => val.toUpperCase());

export const DepartmentValidationSchema = z.object({
  name: nameSchema,
  code: codeSchema,
  status: z.boolean().default(true),
});

export const UpdateDepartmentValidationSchema = z
  .object({
    name: nameSchema.optional(),
    code: codeSchema.optional(),
    status: z.boolean().optional(),
  })
  .refine(
    (data) =>
      data.name !== undefined ||
      data.code !== undefined ||
      data.status !== undefined,
    {
      message:
        "At least one field (name, code, or status) must be provided for update",
    },
  );

export default DepartmentValidationSchema;
