import userModel from "../models/user.model.js";
import { generateAccessToken, generateRefreshToken } from "../utils/util.js";

import jwt from "jsonwebtoken";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
};

const registerUser = async (req, res) => {
  try {
    const { user_name, user_password, user_email } = req.body;

    const existingUser = await userModel.findOne({ user_email });

    if (existingUser) {
      return res.status(409).json({
        message: "Existing User",
      });
    }

    const user = await userModel.create({
      user_name,
      user_password,
      user_email,
    });

    res.status(201).json({
      message: "Registered new user",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error while registering user",
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { user_email, user_password } = req.body;

    const validUser = await userModel.findOne({ user_email }).select("+user_password");

    if (!validUser) {
      return res.status(403).json({
        message: "Invalid E-mail or password",
      });
    }

    const isMatch = await validUser.comparePassword(user_password);

    if (!isMatch) {
      return res.status(403).json({
        message: "Invalid E-mail or password",
      });
    }

    validUser.user_password = undefined; // prevent the user_password from being sent to frontend

    const refreshToken = generateRefreshToken(validUser._id);
    const accessToken = generateAccessToken(validUser._id);

    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.cookie("accessToken", accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });

    res.status(200).json({
      message: "User logged-in",
      accessToken,
      user: validUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error while logging user",
    });
  }
};

const rotateTokens = async (req, res) => {
  try {
    const expired_refreshToken = req.cookies.refreshToken;

    if (!expired_refreshToken) {
      return res.status(401).json({
        message: "Unable to find the refreshToken",
      });
    }

    const decoded = jwt.verify(expired_refreshToken, process.env.JWT_REFRESH_SECRET);

    const accessToken = generateAccessToken(decoded.id);
    const refreshToken = generateRefreshToken(decoded.id);

    res.cookie("accessToken", accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "Token rotation successful",
      accessToken,
    });
  } catch (error) {
    console.log(error);
    res.status(401).json({
      message: "Invalid accessToken | Unauthorized",
    });
  }
};

const logoutUser = async (req, res) => {
  res.clearCookie("refreshToken", cookieOptions);
  res.clearCookie("accessToken", cookieOptions);

  return res.status(200).json({
    message: "User logged-out successfully",
  });
};

export { registerUser, loginUser, rotateTokens, logoutUser };
