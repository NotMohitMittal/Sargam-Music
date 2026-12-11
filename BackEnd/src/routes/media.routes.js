import express from "express";
import { checkUserLogin } from "../middlewares/auth.middleware.js";
import { getImageKitAuth } from "../controllers/media.controller.js";

const router = express.Router();

// Protected: only logged-in users can request an upload signature
router.get("/auth", checkUserLogin, getImageKitAuth);

export default router;
