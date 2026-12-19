import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "novahighinteriors";

export function hasMongoUri() {
  return Boolean(uri && uri.trim().length > 0);
}

export async function getMongoDb() {
  if (!hasMongoUri()) {
    return null;
  }

  if (!globalThis._mongoClientPromise) {
    const client = new MongoClient(uri, {
      tls: true,
      family: 4,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      maxPoolSize: 10,
    });
    globalThis._mongoClientPromise = client.connect().catch((err) => {
      globalThis._mongoClientPromise = null;
      throw err;
    });
  }

  try {
    const client = await globalThis._mongoClientPromise;
    return client.db(dbName);
  } catch (err) {
    globalThis._mongoClientPromise = null;
    throw err;
  }
}
