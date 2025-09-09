/**
 * CommentHandler.ts
 * ----------------
 * This file contains a class for handling comments and integrating with the AI service.
 */

import { OpenAIService } from "../AI/OpenAIService";
import { JiraService } from "../../services/jira/JiraService";
import { CommentAnalyzer } from "../Comments/CommentAnalyzer";

type WebhookResponse = {
  status: number;
  message: string;
};

export class CommentHandler {
  static async handle(reqBody: any): Promise<WebhookResponse> {
    const jiraService = new JiraService();
    const openAIService = new OpenAIService(process.env.OPENAI_API_KEY!);
    const { issue, comment } = reqBody;

    if (!CommentAnalyzer.isFeedbackForAI(comment.body)) {
      return { status: 200, message: "Ignored: Not AI feedback" };
    }

    const aiResponse = await jiraService.comments.getLastAIComment(issue.key);
    const prompt = CommentAnalyzer.extractFeedback(aiResponse, comment.body);

    const improvedResponse = await openAIService.generateResponse(
      prompt,
      "Take the user's edits and update the answer, preserving the structure and content of the original response."
    );

    await jiraService.comments.addComment(
      issue.key,
      `**Updated version:**\n${improvedResponse}`
    );

    return { status: 200, message: "Comment processed successfully" };
  }
}
