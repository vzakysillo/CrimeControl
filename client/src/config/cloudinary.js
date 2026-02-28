export const CLOUDINARY_CLOUD_NAME = "djky6fior";
export const CLOUDINARY_UPLOAD_PRESET = "submissions_unsigned";

export const uploadImageToCloudinary = async (base64, folder = "submissions") => {
  try {
    const dataUri = base64.startsWith("data:")
      ? base64
      : `data:image/jpeg;base64,${base64}`;

    const body = new FormData();
    body.append("file", dataUri);
    body.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
    body.append("folder", folder);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.log("Cloudinary upload failed:", data?.error?.message ?? data);
      return null;
    }

    console.log("Cloudinary upload success:", data.secure_url);
    return data.secure_url;
  } catch (error) {
    console.log("Cloudinary upload error:", error);
    return null;
  }
};