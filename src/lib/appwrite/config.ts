import { Client, Account, Databases, Storage, Avatars } from "appwrite";

// Validate environment variables
const requiredEnvVars = {
  url: import.meta.env.VITE_APPWRITE_URL,
  projectId: import.meta.env.VITE_APPWRITE_PROJECT_ID,
  databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
  storageId: import.meta.env.VITE_APPWRITE_STORAGE_ID,
  userCollectionId: import.meta.env.VITE_APPWRITE_USER_COLLECTION_ID,
  postCollectionId: import.meta.env.VITE_APPWRITE_POST_COLLECTION_ID,
  savesCollectionId: import.meta.env.VITE_APPWRITE_SAVES_COLLECTION_ID,
  commentCollectionId: import.meta.env.VITE_APPWRITE_COMMENT_COLLECTION_ID || "",
  adsCollectionId: import.meta.env.VITE_APPWRITE_ADS_COLLECTION_ID || "",
};

// Check for missing environment variables
const missingVars = Object.entries(requiredEnvVars)
  .filter(([key, value]) => !value)
  .map(([key]) => key);

if (missingVars.length > 0) {
  const errorMessage = `Missing required Appwrite environment variables: ${missingVars.join(", ")}. Please check your .env.local file.`;
  console.error("❌", errorMessage);
  console.error("Missing variables:", missingVars);
  // Throw error in development, but allow app to continue in production (with warnings)
  if (import.meta.env.DEV) {
    throw new Error(errorMessage);
  }
}

export const appwriteConfig = requiredEnvVars as {
  url: string;
  projectId: string;
  databaseId: string;
  storageId: string;
  userCollectionId: string;
  postCollectionId: string;
  savesCollectionId: string;
  commentCollectionId: string;
  adsCollectionId: string;
};

export const client = new Client();

client.setEndpoint(appwriteConfig.url);
client.setProject(appwriteConfig.projectId);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export const avatars = new Avatars(client);
