import z from "zod";

const nameSchema = z
  .string()
  .trim()
  .min(2, { message: "Vendor name must be at least 2 characters long" })
  .max(100, { message: "Vendor name must be at most 100 characters long" });

const contactPersonNameSchema = z
  .string()
  .trim()
  .max(100, {
    message: "Contact person name must be at most 100 characters long",
  })
  .transform((val) => (val === "" ? undefined : val))
  .refine((val) => val === undefined || val.length >= 2, {
    message: "Contact person name must be at least 2 characters long",
  })
  .optional();

const contactNumberSchema = z
  .string()
  .trim()
  .min(7, { message: "Contact number must be at least 7 characters long" })
  .max(20, { message: "Contact number must be at most 20 characters long" });

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .transform((val) => (val === "" ? undefined : val))
  .refine((val) => val === undefined || z.email().safeParse(val).success, {
    message: "Invalid email address",
  })
  .optional();

export const VendorValidationSchema = z.object({
  name: nameSchema,
  contactPersonName: contactPersonNameSchema,
  contactNumber: contactNumberSchema,
  email: emailSchema,
  status: z.boolean().default(true),
});

export const UpdateVendorValidationSchema = z
  .object({
    name: nameSchema.optional(),
    contactPersonName: contactPersonNameSchema,
    contactNumber: contactNumberSchema.optional(),
    email: emailSchema,
    status: z.boolean().optional(),
  })
  .refine((data) => Object.values(data).some((val) => val !== undefined), {
    message: "At least one field must be provided for update",
  });

export default VendorValidationSchema;
