/**
 * test-webhook.ts
 * ----------------
 * This file contains a script to test the Jira webhook integration.
 * It sends a sample payload to the webhook URL to simulate a Jira event.
 */

const webhookUrl = "https://11111111111.ngrok-free.app/jira-webhook"; // change to your actual webhook URL

const payload = {
  issue: {
    key: "TEST-123",
    fields: {
      status: {
        name: "Ready for QA",
      },
    },
  },
};

async function testWebhookSending() {
  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    console.log(`📤 request sended: ${response.status}`);
  } catch (error) {
    console.error("❌ webhook sending error:", error);
  }
}

testWebhookSending();
