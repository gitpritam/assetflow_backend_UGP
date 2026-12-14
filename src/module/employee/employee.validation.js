import z from "zod";
import EMPLOYEE_ROLE from "./employee.constant.js";

const employeeValidationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, { message: "Name must be at least 3 characters long" })
    .max(50, { message: "Name must be at most 50 characters long" }),
  email: z.email({ message: "Please provide a valid email address1111" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long" })
    .max(50, { message: "Password must be at most 50 characters long" }),
  avatarUrl: z.url({ message: "Please provide a valid URL" }).optional(),
  role: z
    .enum(EMPLOYEE_ROLE, { message: "Please provide a valid role" })
    .default("EMPLOYEE"),
});

export default employeeValidationSchema;
