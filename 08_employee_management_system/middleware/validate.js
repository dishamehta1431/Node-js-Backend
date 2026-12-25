import HttpError from "../middleware/HttpError.js";

const validate = (schema) => async (req, res, next) => {
  try {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      throw new HttpError(400, result.error.issues[0].message);
    }

    req.body = result.data;

    next();
  } catch (error) {
    next(error);
  }
};

export default validate;
