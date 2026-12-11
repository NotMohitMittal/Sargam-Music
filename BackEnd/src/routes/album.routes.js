import express from "express";
import { body } from "express-validator";

import { getAlbum, createAlbum, addSongs, getAlbumPlaylist } from "../controllers/album.controller.js";
import upload from "../middlewares/multer.middleware.js";
import { checkUserLogin, validateUserInput } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post(
  "/create",
  upload.single("album_cover"),
  checkUserLogin,
  [
    body("album_title")
      .trim()
      .notEmpty()
      .withMessage("Album title is required")
      .isLength({ min: 2, max: 100 })
      .withMessage("Album title must be between 2 and 100 characters"),
    body("album_genre")
      .optional()
      .trim()
      .toLowerCase()
      .isIn(["chill", "rap", "sad", "romantic", "party"])
      .withMessage("Album genre is invalid"),
  ],
  validateUserInput,
  createAlbum,
);

export default router;
