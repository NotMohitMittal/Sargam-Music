import mongoose from "mongoose";

const songSchema = mongoose.Schema(
  {
    song_title: {
      type: String,
      required: true,
    },
    song_artist: {
      type: String,
      required: true,
    },
    song_genre: {
      type: String,
      enum: ["chill", "rap", "sad", "romantic", "party"],
      default: "party",
      required: true,
    },
    song_duration: {
      type: Number, // in seconds
      required: true,
    },
    song_language: {
      type: String,
      default: "Hindi",
    },
    play_count: {
      type: String,
      default: 0,
    },

    // Cloud-storage
    song_url: {
      type: String,
      required: true,
    },
    audio_file_id: {
      // for deleting the song from the imageKit
      type: String,
    },
    song_cover: {
      type: String,
      required: true,
    },
    song_cover_file_id: {
      type: String,
    },

    uploaded_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

// text index so users can search by artist, title, or album.
songSchema.index({
  song_title: "text",
  song_artist: "text",
  album: "text",
});

const songModel = mongoose.model("Song", songSchema);

export default songModel;
