import { Logger } from "../../utils/logger";
import { WebhookResponse } from "./types";

type WebhookHandler = (reqBody: any) => Promise<WebhookResponse>;

export class WebhookRegistry {
  private handlers: Map<string, WebhookHandler> = new Map();

  registerHandler(eventType: string, handler: WebhookHandler): void {
    this.handlers.set(eventType, handler);
  }

  async handle(reqBody: any): Promise<WebhookResponse> {
    for (const [eventType, handler] of this.handlers) {
      if (this.detectEventType(reqBody, eventType)) {
        Logger.debug(`Processing ${eventType} webhook...`);
        return handler(reqBody);
      }
    }
    return { status: 400, message: "Unsupported webhook type" };
  }

  private detectEventType(reqBody: any, eventType: string): boolean {
    const detectors: Record<string, (body: any) => boolean> = {
      comment: body => !!body.comment,
      status: body => !!body.changelog,
      issueCreated: body => body.issue_event_type_name === "issue_created",
    };

    return detectors[eventType]?.(reqBody) || false;
  }
}
