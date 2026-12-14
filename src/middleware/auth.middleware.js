import CustomError from "../shared/utils/CustomError.js";
import { decodeAccessToken } from "../shared/utils/jwt.js";

export const authenticate = (req, res, next) => {
  try {
    //check in header first then cookies
    const token =
      req.headers.authorization?.split(" ")[1] || req.cookies.accessToken;
    if (!token) {
      return res.status(401).json({ message: "Unauthenticated" });
    }

    //Decode the jwt token
    const decodedJWT = decodeAccessToken(token, process.env.JWT_SECRET);
    if (!decodedJWT) {
      return res.status(401).json({ message: "Unauthenticated" });
    }
    req.employee = decodedJWT;
    next();
  } catch (err) {
    next(err);
  }
};

export const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.employee) {
      return next(CustomError("Unauthorized", 403));
    }
    if (!roles.includes(req.employee.role)) {
      return next(new CustomError("Unauthorized", 403));
    }
    console.log(req.body);
    next();
  };
};
