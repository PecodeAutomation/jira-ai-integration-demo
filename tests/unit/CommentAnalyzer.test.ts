import { CommentAnalyzer } from "../../src/entities/Comments/CommentAnalyzer";

describe("CommentAnalyzer", () => {
  describe("isFeedbackForAI", () => {
    it("should return true for comments with AI Fix keyword", () => {
      const comment = "Please AI Fix: this needs improvement";
      expect(CommentAnalyzer.isFeedbackForAI(comment)).toBe(true);
    });

    it("should return true for comments with AI Improvement keyword", () => {
      const comment = "AI Improvement: update the checklist";
      expect(CommentAnalyzer.isFeedbackForAI(comment)).toBe(true);
    });

    it("should return false for regular comments", () => {
      const comment = "This looks good to me";
      expect(CommentAnalyzer.isFeedbackForAI(comment)).toBe(false);
    });

    it("should be case insensitive", () => {
      const comment = "ai fix: make this better";
      expect(CommentAnalyzer.isFeedbackForAI(comment)).toBe(true);
    });
  });

  describe("extractFeedback", () => {
    it("should combine AI response and user comment correctly", () => {
      const aiResponse = "Checklist:\n1. Test A\n2. Test B";
      const userComment = "AI Fix: add test case for edge scenario";

      const result = CommentAnalyzer.extractFeedback(aiResponse, userComment);

      expect(result).toContain("Initial response AI:");
      expect(result).toContain("User edits:");
      expect(result).toContain(aiResponse);
      expect(result).toContain(userComment);
    });
  });
});
