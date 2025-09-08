import { BaseTicket } from "./BaseTicket";
import { PromptService } from "../../services/prompts/PromptService";

export class TaskSolutionTicket extends BaseTicket {
  async analyze() {
    const { summary, description, issueType } = await this.getTicketData();
    console.log(issueType);

    const response = await this.aiService.generateResponse(
      await PromptService.getTaskSolutionPrompt(summary, description),
      "You are a technical architect"
    );

    await this.jiraService.addComment(
      this.issueKey,
      `
      **AI-Response:**
      **Architectural solution:**
      ${response.content}
    `
    );
  }
}
