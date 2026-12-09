import jwt from "jsonwebtoken";

const generateRefreshToken = (userId) => {
  return jwt.sign({ id: userId.toString() }, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
};

const generateAccessToken = (userId) => {
  return jwt.sign({ id: userId.toString() }, process.env.JWT_ACCESS_SECRET, { expiresIn: "15m" });
};

export { generateAccessToken, generateRefreshToken };
