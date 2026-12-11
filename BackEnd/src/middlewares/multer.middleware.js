import multer from "multer";

const storage = multer.memoryStorage();

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "audio/mpeg", // .mp3
  "audio/wav",
  "audio/ogg",
  "audio/mp4", // .m4a
  "audio/flac",
];

//  UNDERSTAND THIS METHOD -> REQUIRED
const fileFilter = (req, file, cb) => {
  if (ALLOWED_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Unsupported file type: ${file.mimetype}`), false);            
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 20 * 1024 * 1024, // 20MB max per file (enough for audio)
  },
});

export default upload;
