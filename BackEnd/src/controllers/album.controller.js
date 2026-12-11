import albumModel from "../models/album.model.js";
import songModel from "../models/song.model.js";
import { uploadToImageKit } from "../utils/imagekit.js";

const createAlbum = async (req, res) => {
  try {
    const { album_title, album_genre } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Album cover image is required",
      });
    }

    // please don't use req.file -> TO-DO
    const coverUpload = await uploadToImageKit(req.file, "/sargam/album_covers");

    const album = await albumModel.create({
      album_title,
      album_cover: coverUpload.url,
      cover_file_id: coverUpload.fileId,
      album_genre,
      album_artist: req.user.id,
    });

    return res.status(201).json({
      message: "Album created successfully",
      album,
    });
  } catch (error) {
    console.error("createAlbum error:", error);
    return res.status(500).json({
      message: "Database error | Unable to create the album",
    });
  }
};

const addSongs = async (req, res) => {
  try {
    const { albumId, songId } = req.body;

    const album = await albumModel.findById(albumId);

    if (!album) {
      return res.status(404).json({
        message: "Unable to find the album | Enter a valid album ID",
      });
    }

    if (album.album_artist.toString() === req.user.id) {
      return res.status(403).json({
        message: "Unauthorized | You don't have permission to make the changes into the album",
      });
    }

    const song = await songModel.findById(songId);

    if (!song) {
      return res.status(404).json({
        message: "Unable to find the song | Enter a valid song ID",
      });
    }

    const songAlreadyExists = album.songs.some((id) => id._id.toString() === song._id.toString());

    if (songAlreadyExists) {
      return res.status(409).json({
        message: "Song already exists in the album",
      });
    }

    album.songs.push(songId);
    await album.save();

    res.status(201).json({
      message: "Song added into the album",
      album,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Database error | Error while adding songs",
    });
  }
};

const getAlbum = async (req, res) => {
  try {
    // ideally this value should be taken from req.params
    const { albumId } = req.params; // because .get() doesn't have a request body

    const album = await albumModel.findById(albumId).populate("album_artist", "user_name").populate("songs");

    if (!album) {
      return res.status(404).json({
        message: "Unable to find the album | Invalid E-mail ID",
      });
    }

    res.status(200).json({
      message: "Album fetched",
      album, // this response has to be checked
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Database error | Error while fetching album",
    });
  }
};

const getAlbumPlaylist = async (req, res) => {
  try {
    // ideally this value should be taken from req.params
    const { albumId } = req.body;

    const album_playlist = await albumModel.findById(albumId).populate("songs");

    if (!album_playlist) {
      return res.status(404).json({
        message: "Unable to find the album | Invalid album ID",
      });
    }

    res.status(200).json({
      message: "Fetched song lists",
      album_playlist: album_playlist,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Database error | Error while fetching album's playlist",
    });
  }
};

export { createAlbum, addSongs, getAlbum, getAlbumPlaylist };
