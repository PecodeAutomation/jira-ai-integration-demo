import { BaseTicket } from "./BaseTicket";
import { PromptService } from "../../services/prompts/PromptService";

export class TaskChecklistTicket extends BaseTicket {
  async analyze() {
    const { summary, description } = await this.getTicketData();

    const response = await this.aiService.generateResponse(
      await PromptService.getChecklistPrompt(summary, description),
      "You are a QA engineer"
    );

    await this.jiraService.addComment(
      this.issueKey,
      `
      **AI-Response:**
      **Checklist:**
      ${response.content}
    `
    );
  }
}
