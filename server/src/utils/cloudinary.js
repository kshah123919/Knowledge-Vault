import { v2 as cloudinary } from "cloudinary";

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;

        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        });

        const response = await cloudinary.uploader.upload(localFilePath, {
            folder: "avatars",
        });

        return response;
    } catch (error) {
        console.log(error);
        return null;
    }
};
const uploadResourceToCloudinary = async (localFilePath) => {
    // we'll write this next
    try {
        if (!localFilePath) return null;

        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        });
          const response = await cloudinary.uploader.upload(localFilePath, {
            folder: "resources",
            resource_type: "image",
        });

        return response;
  
    }catch(error){
        console.log(error);
        return null;
    }

};

const deleteFromCloudinary = async (publicId) => {
    try{
if(!publicId) return null;
 cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        });
   const response=await cloudinary.uploader.destroy(publicId);
   return response;
    }catch(error){
        console.log(error);
        return null;
    }
};
export { 
    uploadOnCloudinary,
     deleteFromCloudinary,
     uploadResourceToCloudinary
     };