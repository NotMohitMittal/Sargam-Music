import express from "express";
import { body } from "express-validator";

import { uploadSong } from "../controllers/song.controller.js";
import { checkUserLogin, validateUserInput } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/multer.middleware.js";

const router = express.Router();

// await uploadToImageKit(file, "/sargam/albums");  --> You can use this too

router.post(
  "/upload",
  checkUserLogin,
  upload.fields([
    { name: "song_audio", maxCount: 1 },
    { name: "song_cover", maxCount: 1 },
  ]),
  [
    body("song_title").trim().notEmpty().withMessage("Song title is required"),
    body("song_artist").trim().notEmpty().withMessage("Song artist is required"),
    body("song_genre")
      .optional()
      .trim()
      .toLowerCase()
      .isIn(["chill", "rap", "sad", "romantic", "party"])
      .withMessage("Invalid song genre"),
    body("song_duration").isNumeric().withMessage("Song duration must be a number (in seconds)"),
    body("song_language").optional().trim().notEmpty().withMessage("Song language cannot be empty"),
  ],
  validateUserInput,
  uploadSong,
);



export default router;
