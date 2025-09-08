/**
 * BugAnalysisTicket
 * -----------------
 * Handles AI-based analysis for Jira issues of type "Bug".
 * Generates a technical analysis and posts it as a comment to Jira.
 */

import { BaseTicket } from "./BaseTicket";
import { PromptService } from "../../services/prompts/PromptService";

export class BugAnalysisTicket extends BaseTicket {
  async analyze(): Promise<void> {
    const { summary, description } = await this.getTicketData();

    const aiResponse = await this.aiService.generateResponse(
      await PromptService.getBugAnalysisPrompt(summary, description),
      "You are an experienced developer analyzing a bug."
    );

    await this.jiraService.addComment(
      this.issueKey,
      `
      **🤖 AI Bug Analysis**
      ---
      ${aiResponse.content}
    `
    );
  }
}

