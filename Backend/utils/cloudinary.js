import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

export const uploadMedia = async (file) => {
  try {
    const upLoadResponse = await cloudinary.uploader.upload(file, {
      resource_type: "auto",
    });
    return upLoadResponse;
  } catch (error) {
    console.log("Cloudinary upload error", error);
  }
};
              
export const deleteMediaFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.log("Cloudinary delete error", error);
  }
};           
             
export const deleteVideoFromCloudinary = async (
  publicId,
  { resource_type = "video" }
) => {
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type });
  } catch (error) {
    console.log("Cloudinary delete error", error);
  }
};
