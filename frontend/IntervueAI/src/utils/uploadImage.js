import { API_PATHS } from './apiPaths'; // Corrected path
import axiosInstance from './axiosInstance';

const uploadImage = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile); // Corrected syntax

  try {
    const response = await axiosInstance.post(API_PATHS.AUTH.UPLOAD_IMAGE, formData, {
      headers: {
        'Content-Type': 'multipart/form-data', // Required for file uploads
      },
    });
    return response.data; // Returns the uploaded image URL or data
  } catch (error) {
    console.error('Error uploading the image:', error);
    throw error;
  }
};

export default uploadImage;
