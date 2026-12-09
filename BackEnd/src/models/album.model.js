import mongoose from "mongoose";

const albumSchema = new mongoose.Schema(
  {
    album_title: {
      type: String,
      required: true,
      trim: true,
    },
    album_artist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ImageKit
    album_cover: {
      type: String,
      required: true,
    },
    cover_file_id: {
      type: String,
    },
    songs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Song",
      },
    ],
    album_genre: {
      type: String,
      enum: ["chill", "rap", "sad", "romantic", "party"],
      default: "party",
    },
    release_date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

const albumModel = mongoose.model("Album", albumSchema);

export default albumModel;
