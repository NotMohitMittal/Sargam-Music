import express from "express";
import { body } from "express-validator";

import { registerUser, loginUser, logoutUser, rotateTokens } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/register", [], registerUser);
router.post("/login", [], loginUser);
router.post("/logoutUser", logoutUser);
router.post("/refresh-token", rotateTokens);

export default router;
