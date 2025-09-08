import { CommentHandler } from "../../entities/Handlers/CommentHandler";
import { WebhookRegistry } from "./WebhookRegistry";
import { Logger } from "../../utils/logger";
import { StatusHandler } from "../../entities/Handlers/StatusHandler";

const registry = new WebhookRegistry();
registry.registerHandler("comment", CommentHandler.handle);
registry.registerHandler("status", StatusHandler.handle);

export class WebhookService {
  static async handle(reqBody: any) {
    try {
      return await registry.handle(reqBody);
    } catch (error) {
      Logger.error("Webhook processing failed:", error);
      return { status: 500, message: "Internal Server Error" };
    }
  }
}
