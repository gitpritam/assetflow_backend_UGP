import { safeParse } from "zod";
import CustomError from "./CustomError.js";
import formatZodErrors from "./formatZodErrors.js";

/**
 * Validate input against a Zod schema and throw CustomError(400) on failure.
 * @param {import("zod").ZodTypeAny} schema
 * @param {unknown} data
 * @returns {any}
 */
const validateSchema = (schema, data) => {
  const result = safeParse(schema, data);
  if (!result.success) {
    throw new CustomError(
      "Validation failed",
      400,
      formatZodErrors(result.error),
    );
  }
  return result.data;
};

export default validateSchema;
