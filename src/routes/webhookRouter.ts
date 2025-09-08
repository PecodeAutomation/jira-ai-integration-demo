import { Router } from "express";
import { WebhookService } from "../services/webhooks/WebhookService";
import { Logger } from "../utils/logger";

export const webhookRouter = Router();

webhookRouter.post("/", async (req, res) => {
  try {
    Logger.info("📩 Jira Webhook received:", JSON.stringify(req.body, null, 2));

    const result = await WebhookService.handle(req.body);

    Logger.info(`✅ Processing result: ${result.message}`);
    res.status(result.status).send(result.message);
  } catch (error) {
    Logger.error("❌ Critical error:", error);
    res.status(500).send("Internal Server Error");
  }
});
