import userModel from "../models/user.model.js";
import { generateAccessToken, generateRefreshToken } from "../utils/util.js";

const cookieOptions = {
  httOnly: true,
  secure: process.env.NODE_ENV ? true : false,
  sameSite: "strict",
};

const registerUser = async (req, res) => {
  try {
    const { user_name, user_password, user_email } = req.body;

    const existingUser = await userModel.findOne(user_email);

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

    const refreshToken = generateRefreshToken(user._id);
    const accessToken = generateAccessToken(user._id);

    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.cookie("accessToken", accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });

    res.status(201).json({
      message: "Registered new user",
      accessToken,
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Database error while registering user",
    });
  }
};

const loginUser = async (req, res) => {};

export { registerUser, loginUser };
