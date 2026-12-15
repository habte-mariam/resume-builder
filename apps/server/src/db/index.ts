import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema.js";
import "dotenv/config";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error("❌ ERROR: DATABASE_URL አልተገኘም! .env ፋይልህን እይ።");
  throw new Error("DATABASE_URL is not defined");
}

const isLocalDb =
  connectionString.includes("localhost") ||
  connectionString.includes("127.0.0.1") ||
  connectionString.includes("@db:");

const client = postgres(
  connectionString,
  isLocalDb ? {} : { ssl: "require" }
);

export const db = drizzle(client, { schema });
