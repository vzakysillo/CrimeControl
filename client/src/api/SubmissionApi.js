import AsyncStorage from "@react-native-async-storage/async-storage";
import { BASE_URL } from "../storage/keys";
import { dbReady as db } from "../db/SubmissionsLocal";
import { uploadImageToCloudinary } from "../config/cloudinary";

const normalizeSubmission = (item) => ({
  description: (item.description ?? item.title ?? "").trim(),
  latitude: Number(item.location?.lat ?? item.latitude ?? 0),
  longitude: Number(item.location?.lng ?? item.longitude ?? 0),
});

const isSameSubmission = (a, b) => {
  const na = normalizeSubmission(a);
  const nb = normalizeSubmission(b);

  return (
    na.description === nb.description &&
    na.latitude === nb.latitude &&
    na.longitude === nb.longitude
  );
};

export const syncServerToLocal = async (serverSubmissions) => {
  const database = await db;

  console.log("Sync: Server → Local");

  const localSubmissions = await database.getAllAsync(
    `SELECT * FROM submissions`
  );

  for (const serverItem of serverSubmissions) {
    const localMatch = localSubmissions.find((localItem) =>
      isSameSubmission(localItem, serverItem)
    );

    if (!localMatch) {
      console.log("Downloading:", serverItem.description);

      let base64 = null;

      if (serverItem.imageUrl) {
        try {
          const imageResponse = await fetch(serverItem.imageUrl);
          const blob = await imageResponse.blob();
          const reader = new FileReader();

          base64 = await new Promise((resolve, reject) => {
            reader.onloadend = () =>
              resolve(reader.result.split(",")[1]);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });
        } catch {
          console.log("Image download failed");
        }
      }

      await database.runAsync(
        `INSERT INTO submissions
         (description, photoBase64, latitude, longitude, createdAt, category, status, userId)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        serverItem.description ?? serverItem.title,
        base64,
        serverItem.location?.lat ?? serverItem.latitude,
        serverItem.location?.lng ?? serverItem.longitude,
        new Date(serverItem.createdAt).toISOString(),
        serverItem.category ?? null,
        serverItem.status ?? "pending",
        serverItem.userId?._id ?? serverItem.userId ?? null
      );

      continue;
    }

    if (
      serverItem.status === "approved" &&
      localMatch.status !== "approved"
    ) {
      console.log("Updating status → approved");

      await database.runAsync(
        `UPDATE submissions SET status = 'approved' WHERE id = ?`,
        localMatch.id
      );
    }
  }
};

export const syncLocalToServer = async (serverSubmissions) => {
  const database = await db;

  console.log("Sync: Local → Server");

  const token = await AsyncStorage.getItem("token");
  if (!token) {
    console.log("No token — skipping upload");
    return;
  }

  const localSubmissions = await database.getAllAsync(
    `SELECT * FROM submissions`
  );

  for (const localItem of localSubmissions) {
    const serverMatch = serverSubmissions.find((serverItem) =>
      isSameSubmission(localItem, serverItem)
    );

    if (serverMatch) {
      if (
        serverMatch.status === "approved" &&
        localItem.status !== "approved"
      ) {
        console.log("Syncing approved status from server");

        await database.runAsync(
          `UPDATE submissions SET status = 'approved' WHERE id = ?`,
          localItem.id
        );
      }

      continue;
    }

    console.log("Uploading:", localItem.description);

    try {
      let imageUrl = null;

      if (localItem.photoBase64) {
        imageUrl = await uploadImageToCloudinary(
          localItem.photoBase64
        );
      }

      const response = await fetch(`${BASE_URL}/submissions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: localItem.description,
          description: localItem.description,
          category: localItem.category ?? "other",
          location: {
            lat: Number(localItem.latitude),
            lng: Number(localItem.longitude),
          },
          imageUrl,
        }),
      });

      if (!response.ok) {
        console.log("Upload failed");
        continue;
      }

      console.log("Uploaded successfully");
    } catch (error) {
      console.log("Upload error:", error);
    }
  }
};

export const syncAllSubmissions = async () => {
  try {
    console.log("Starting full sync...");

    const response = await fetch(`${BASE_URL}/submissions/all`);

    if (!response.ok) {
      console.log("Failed to fetch /submissions/all");
      return;
    }

    const serverSubmissions = await response.json();

    await syncServerToLocal(serverSubmissions);
    await syncLocalToServer(serverSubmissions);

    console.log("Full sync complete");
  } catch (error) {
    console.log("Sync error:", error);
  }
};