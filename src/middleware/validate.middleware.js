import asyncHandler from "../shared/utils/asyncHandler.js";

const validate = (schema) => {
  return asyncHandler(async (req, res, next) => {
    if (schema.params) {
      req.params = await schema.params.parseAsync(req.params);
    }
    if (schema.body) {
      req.body = await schema.body.parseAsync(req.body);
    }
    if (schema.query) {
      req.query = await schema.query.parseAsync(req.query);
    }
    next();
  });
};

export default validate;
