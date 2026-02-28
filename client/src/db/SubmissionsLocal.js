import * as SQLite from "expo-sqlite";


let resolveReady;
export const dbReady = new Promise((resolve) => {
  resolveReady = resolve;
});

const db = SQLite.openDatabaseAsync("submissions.db");

export const initDB = async () => {
  const database = await db;

  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      description TEXT NOT NULL,
      photoBase64 TEXT,
      latitude REAL,
      longitude REAL,
      createdAt TEXT,
      category TEXT,
      status TEXT DEFAULT 'pending',
      userId TEXT
    );
  `);

  resolveReady(database);
};

export const getSubmissionDates = async () => {
  const database = await dbReady;

  const result = await database.getAllAsync(
    `
    SELECT DISTINCT substr(createdAt, 1, 10) AS date
    FROM submissions
    WHERE status = 'approved'
    `
  );

  return result.map((r) => r.date);
};

export const getSubmissionsByDate = async (date) => {
  const database = await dbReady;

  return await database.getAllAsync(
    `
    SELECT
      id,
      description,
      latitude,
      longitude,
      createdAt,
      category,
      status,
      userId
    FROM submissions
    WHERE latitude IS NOT NULL
      AND longitude IS NOT NULL
      AND status = 'approved'
      AND substr(createdAt, 1, 10) = ?
    `,
    date
  );
};

export const getSubmissionById = async (id) => {
  const database = await dbReady;

  return await database.getFirstAsync(
    `SELECT * FROM submissions WHERE id = ?`,
    id
  );
};

export const createSubmission = async ({
  description,
  latitude,
  longitude,
  createdAt,
  photoBase64 = null,
  category,
  status = "pending",
  userId = null,
}) => {
  const database = await dbReady;

  await database.runAsync(
    `INSERT INTO submissions
     (description, photoBase64, latitude, longitude, createdAt, category, status, userId)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    description,
    photoBase64,
    latitude,
    longitude,
    createdAt,
    category,
    status,
    userId
  );
};

export const clearSubmissions = async () => {
  const database = await dbReady;
  await database.execAsync(`DELETE FROM submissions`);
};