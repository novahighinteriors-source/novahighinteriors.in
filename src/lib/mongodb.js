import dns from "dns";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "novahighinteriors";

const CLIENT_OPTIONS = {
  tls: true,
  family: 4,
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
  maxPoolSize: 10,
};

export function hasMongoUri() {
  return Boolean(uri && uri.trim().length > 0);
}

async function connectWithDnsFallback() {
  try {
    const client = new MongoClient(uri, CLIENT_OPTIONS);
    return await client.connect();
  } catch (err) {
    // Some local ISP routers time out on SRV DNS lookups; retry with public DNS resolvers.
    if (/querySrv|ETIMEOUT|ENOTFOUND|EAI_AGAIN/i.test(err.message || "")) {
      try {
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
      } catch {
        // Ignore resolver override restriction
      }
      const retryClient = new MongoClient(uri, CLIENT_OPTIONS);
      return await retryClient.connect();
    }
    throw err;
  }
}

export async function getMongoDb() {
  if (!hasMongoUri()) {
    return null;
  }

  if (!globalThis._mongoClientPromise) {
    globalThis._mongoClientPromise = connectWithDnsFallback().catch((err) => {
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
