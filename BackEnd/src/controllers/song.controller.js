import songModel from "../models/song.model.js";
import { uploadToImageKit } from "../utils/imagekit.js";

const uploadSong = async (req, res) => {
  try {
    const { song_title, song_artist, song_genre, song_duration, song_language } = req.body;

    const song_audio = req.files?.song_audio?.[0];
    const song_cover = req.files?.song_cover?.[0];

    if (!song_audio || !song_cover) {
      return res.status(400).json({
        message: "Both song_audio and song_cover files are required",
      });
    }

    // Upload both files in parallel
    // const [uploaded_song_audio, uploaded_song_cover] = await Promise.all([
    //   uploadToImageKit(song_audio, "/sargam/song_audios"),
    //   uploadToImageKit(song_cover, "/sargam/song_covers"),
    // ]);

    const uploaded_song_cover = await uploadToImageKit(song_cover, "/sargam/song_covers");
    const uploaded_song_audio = await uploadToImageKit(song_audio, "/sargam/song_audios");

    const song = await songModel.create({
      song_title,
      song_artist,
      song_genre,
      song_duration: Number(song_duration), // form-data sends everything as strings
      song_language,
      song_url: uploaded_song_audio.url,
      song_file_id: uploaded_song_audio.fileId,
      song_cover: uploaded_song_cover.url,
      song_cover_file_id: uploaded_song_cover.fileId,
      uploaded_by: req.user.id,
    });

    return res.status(201).json({
      message: "New song uploaded",
      song,
    });
  } catch (error) {
    console.error("uploadSong error:", error);
    return res.status(500).json({
      message: "Database error | Unable to create a song",
    });
  }
};



const getSong = async (req, res) => {
  try {
    // Ideally this should be taken from the req.params
    const { songId } = req.params;

    const song = await songModel.findById(songId);

    if (!song) {
      return res.status(404).json({
        message: "Unable to find the song | Invalid song ID",
      });
    }

    res.status(200).json({
      message: "Song fetched",
      song,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Database error | Error while getting the song",
    });
  }
};

export { uploadSong, getSong };
