import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";

const validateUserInput = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array(),
    });
  }

  next();
};

const checkUserLogin = (req, res, next) => {
  try {
    // Checks httpOnly cookie first, falls back to Authorization Bearer header
    const accessToken = req.cookies?.accessToken || req.headers.authorization?.split(" ")[1];

    if (!accessToken) {
      return res.status(401).json({
        message: "Unauthorized | Access token missing",
      });
    }

    const decoded = jwt.verify(accessToken, process.env.JWT_ACCESS_SECRET);
    req.user = decoded;

    next();
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    return res.status(401).json({
      message: "Unauthorized | Invalid or expired token",
    });
  }
};

export { validateUserInput, checkUserLogin };
