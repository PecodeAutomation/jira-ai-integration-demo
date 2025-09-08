import { PromptService } from "../../services/prompts/PromptService";
import { BaseTicket } from "./BaseTicket";

export class ComplexityAnalysisTicket extends BaseTicket {
  async analyze() {
    const { summary, description } = await this.getTicketData();

    const response = await this.aiService.generateResponse(
      await PromptService.getComplexityAnalysisPrompt(summary, description),
      "You are a senior developer estimating task complexity"
    );

    const estimation = JSON.parse(response.content);

    await this.jiraService.updateIssueFields(this.issueKey, {
      priority: { id: this.mapPriority(estimation.priority) },
      customfield_10024: estimation.storyPoints, // ID поля story points
    });

    await this.jiraService.addComment(
      this.issueKey,
      `**AI Estimation:**
      Priority: ${estimation.priority}
      Complexity: ${estimation.complexity}/5
      Story Points: ${estimation.storyPoints}
      Explanation: ${estimation.explanation}`
    );
  }

  private mapPriority(level: number): string {
    const priorityMap: { [key: number]: string } = {
      1: "5", // Lowest
      2: "4", // Low
      3: "3", // Medium
      4: "2", // High
      5: "1", // Highest
    };
    return priorityMap[level] || "3";
  }
}
