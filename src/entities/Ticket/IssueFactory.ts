/**
 * IssueFactory
 * -------------
 * Responsible for creating the correct Issue handler based on Jira issue type.
 * Uses a simple mapping to associate issue types with their corresponding
 * issue-processing classes.
 */

import { JiraService } from "../../services/jira/JiraService";
import { OpenAIService } from "../AI/OpenAIService";
import { BugAnalysisTicket } from "./BugAnalysisTicket";
import { BaseTicket } from "./BaseTicket";
import { IssueTypeTranslation } from "../../config/i18n";
import { ComplexityAnalysisTicket } from "./ComplexityAnalysisTicket";
import { TaskChecklistTicket } from "./TaskChecklistTicket";

export class IssueFactory {
  static async generate(
    jira: JiraService,
    ai: OpenAIService,
    issueKey: string
  ): Promise<BaseTicket> {
    const issueData = await jira.issues.getIssue(issueKey);

    if (!issueData.fields?.issuetype) {
      throw new Error(`Unexpected Jira response: issuetype is missing for ${issueKey}`);
    }

    const normalizedType = IssueTypeTranslation(issueData.fields.issuetype.name);

    const typeMapping: Record<string, new (...args: any[]) => BaseTicket> = {
      Bug: BugAnalysisTicket,
      Task: TaskChecklistTicket,
      Story: ComplexityAnalysisTicket,
      // Add more mappings as new ticket types are supported
    };

    const TicketClass = typeMapping[normalizedType];
    if (!TicketClass) {
      throw new Error(`No ticket handler found for type: ${normalizedType}`);
    }

    return new TicketClass(jira, ai, issueKey);
  }
}

