import request from "supertest";
import express from "express";
import { webhookRouter } from "../../src/routes/webhookRouter";
import { WebhookService } from "../../src/services/webhooks/WebhookService";

jest.mock("../../src/services/webhooks/WebhookService");

const app = express();
app.use(express.json());
app.use("/jirawebhooks", webhookRouter);

describe("Webhook Router E2E", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should process webhook successfully", async () => {
    const mockResponse = { status: 200, message: "Success" };
    (WebhookService.handle as jest.Mock).mockResolvedValue(mockResponse);

    const webhookPayload = {
      issue: { key: "TEST-123" },
      webhookEvent: "jira:issue_updated",
    };

    const response = await request(app)
      .post("/jirawebhooks")
      .send(webhookPayload);

    expect(response.status).toBe(200);
    expect(WebhookService.handle).toHaveBeenCalledWith(webhookPayload);
  });

  it("should handle webhook processing errors", async () => {
    (WebhookService.handle as jest.Mock).mockRejectedValue(
      new Error("Processing failed")
    );

    const response = await request(app).post("/jirawebhooks").send({});

    expect(response.status).toBe(500);
  });

  it("should return health check status", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("OK");
    expect(response.body).toHaveProperty("timestamp");
  });
});
