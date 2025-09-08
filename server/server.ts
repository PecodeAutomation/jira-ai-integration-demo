/**
 * server.ts
 * ----------------
 * Main server file for the Jira Issue Analyzer application.
  * Sets up the Express server, middleware, and routes.
 */

import * as dotenv from "dotenv";
import path from "path";
import express from "express";
import { Logger } from "../src/utils/logger";
import { webhookRouter } from "../src/routes/webhookRouter";

dotenv.config({ path: path.resolve(__dirname, "../.env") }); // Load environment variables

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use("/jirawebhooks", webhookRouter); // jira webhooks endpoint

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

app.listen(PORT, "0.0.0.0", () => {
  Logger.info(`🌍 Server listening on port ${PORT}`);
});
