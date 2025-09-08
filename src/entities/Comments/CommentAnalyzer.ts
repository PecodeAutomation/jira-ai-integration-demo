/**
 * CommentAnalyzer.ts
 * ----------------
 * This file contains a class for analyzing comments and extracting feedback for AI.
 */

export class CommentAnalyzer {
  static isFeedbackForAI(comment: string): boolean {
    const keywords = ["AI Fix:", "AI Improvement:"]; // This is keywords for AI to identify a request for improvement
    return keywords.some((k) => comment.toLowerCase().includes(k));
  }

  static extractFeedback(aiResponse: string, userComment: string): string {
    return `Initial response AI:\n${aiResponse}\n\nUser edits:\n${userComment}`;
  }
}