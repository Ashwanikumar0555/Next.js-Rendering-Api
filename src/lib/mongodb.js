// src/lib/mongodb.js
import { MongoClient, ObjectId } from "mongodb";

// Directly set your MongoDB URI and DB name
const uri = "mongodb+srv://ashwanikumar05556:ashwanikumar@cluster0.49ufg.mongodb.net/";
const dbName = "workbook";

if (!uri) throw new Error("Please add MONGODB_URI");

// Cached client
let client;
let clientPromise;
let cachedDb = null;

export async function getDb() {
  if (cachedDb) return cachedDb;
  if (!clientPromise) {
    client = new MongoClient(uri);
    clientPromise = client.connect();
  }
  const conn = await clientPromise;
  cachedDb = conn.db(dbName);
  return cachedDb;
}

export async function getCollection(name = "companies") {
  const db = await getDb();
  return db.collection(name);
}

export function toObjectId(id) {
  try {
    return new ObjectId(id);
  } catch {
    return null;
  }
}
