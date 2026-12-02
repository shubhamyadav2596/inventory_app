import app from "./app.js";
import env from "./config/env.js";
import { startConsumer } from "./kafka/consumer.js";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import pool from "./db/pool.js";

const schemaPath = fileURLToPath(new URL("./db/schema.sql", import.meta.url));
await pool.query(await readFile(schemaPath, "utf8"));

app.listen(env.port, () => {
  console.log(`🚀 API running on http://localhost:${env.port}`);
  // Start Kafka consumer alongside the API (single Render service)
  startConsumer().catch((err) =>
    console.error("Kafka consumer failed to start:", err.message)
  );
});
