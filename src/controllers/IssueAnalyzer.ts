/**
 * IssueAnalyzer
 * ----------------
 * This controller is the main entry point for analyzing Jira issues.
 * It initializes the Jira and AI services, delegates ticket creation
 * to the IssueFactory, and triggers the analysis process.
 */

import { JiraService } from "../services/jira/JiraService";
import { OpenAIService } from "../entities/AI/OpenAIService";
import { IssueFactory } from "../entities/Ticket/IssueFactory";

export class IssueAnalyzer {
  /**
   * Runs AI-based analysis for a given Jira issue.
   * @param issueKey - The Jira issue key (e.g. "PROJ-123")
   */
  static async executeAnalysis(issueKey: string): Promise<void> {
    const jira = new JiraService();
    const ai = new OpenAIService(process.env.OPENAI_API_KEY ?? "");

    const ticket = await IssueFactory.generate(jira, ai, issueKey);
    await ticket.analyze();
  }
}
