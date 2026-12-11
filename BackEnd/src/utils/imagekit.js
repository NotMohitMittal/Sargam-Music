import ImageKit, { toFile } from "@imagekit/nodejs";

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  timeout: 120 * 1000, // 2 minutes (in ms)
  maxRetries: 2,
});

const uploadToImageKit = async (file, folder = "/sargam") => {
  const response = await imagekit.files.upload({
    file: await toFile(file.buffer, file.originalname),
    fileName: `${Date.now()}-${file.originalname}`,
    folder,
  });

  return {
    url: response.url,
    fileId: response.fileId,
  };
};

// Generates a one-time upload pass for the frontend
const getUploadAuthParams = () => {
  const { token, expire, signature } = imagekit.helper.getAuthenticationParameters();

  return {
    token,
    expire,
    signature,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  };
};

const deleteFromImageKit = async (fileId) => {
  if (!fileId) return;
  await imagekit.files.delete(fileId);
};

export { uploadToImageKit, deleteFromImageKit, getUploadAuthParams };
