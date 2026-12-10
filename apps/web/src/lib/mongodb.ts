import "server-only";
import { MongoClient, ServerApiVersion } from "mongodb";

let client: MongoClient | undefined;

export function workspaceDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is required for hosted storage.");
  client ??= new MongoClient(uri, {
    serverApi: { version: ServerApiVersion.v1 },
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 8000,
  });
  return client.db(process.env.MONGODB_DB || "artha");
}
