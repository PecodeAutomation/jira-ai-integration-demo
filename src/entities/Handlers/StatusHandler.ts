/**
 * StatusHandler.ts
 * ----------------
 * This file contains a class for handling status changes in Jira issues.
 */

import { IssueAnalyzer } from "../../controllers/IssueAnalyzer";
import { Logger } from "../../utils/logger";
import { JiraService } from "../../services/jira/JiraService";

export class StatusHandler {
  static async handle(reqBody: any) {
    const jiraService = new JiraService();
    const statusChange = reqBody.changelog?.items?.find(
      (item: any) => item.field === "status" && item.toString === "Ready for QA"
    );

    if (!statusChange) {
      Logger.debug("Change of status is not on 'Ready for QA'");
      return { status: 200, message: "Ignored: Not Ready for QA status" };
    }

    const issueKey = reqBody.issue?.key;
    if (!issueKey) {
      Logger.error("Missing issueKey");
      return { status: 400, message: "IssueKey is required" };
    }

    const hasExistingComment = await jiraService.comments.hasExistingAIComment(issueKey);

    if (hasExistingComment) {
      Logger.info(`Skipping AI comment for ${issueKey} - already exists`);
      return { status: 200, message: "AI comment already exists - skipped" };
    }

    await IssueAnalyzer.executeAnalysis(issueKey);
    return { status: 200, message: "AI Response generated successfully" };
  }
}
