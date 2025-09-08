/**
 * BaseTicket (Abstract Class)
 * --------------------------
 * Defines the shared structure and behavior of all ticket handlers.
 * Each specific ticket type must implement its own `analyze` method.
 */

import { JiraService } from "../../services/jira/JiraService";
import { OpenAIService } from "../AI/OpenAIService";

export abstract class BaseTicket {
  constructor(
    protected jiraService: JiraService,
    protected aiService: OpenAIService,
    protected issueKey: string
  ) {}

  /** Each ticket type must implement its own analysis process */
  abstract analyze(): Promise<void>;

  /**
   * Retrieves basic data about the Jira issue.
   * Extracts summary, description, and issue type.
   */
  protected async getTicketData() {
    const issue = await this.jiraService.getIssue(this.issueKey);

    if (!issue.fields) {
      throw new Error("Missing `fields` in Jira response");
    }

    return {
      summary: issue.fields.summary ?? "",
      description:
        issue.fields.description?.content?.[0]?.content?.[0]?.text ?? "",
      issueType: issue.fields.issuetype?.name ?? "Unknown",
    };
  }
}

