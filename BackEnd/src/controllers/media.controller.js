import { getUploadAuthParams } from "../utils/imagekit.js";

const getImageKitAuth = (req, res) => {
  try {
    const authParams = getUploadAuthParams();
    return res.status(200).json(authParams);
  } catch (error) {
    console.error("ImageKit auth error:", error);
    return res.status(500).json({
      message: "Unable to generate ImageKit auth parameters",
    });
  }
};

export { getImageKitAuth };
