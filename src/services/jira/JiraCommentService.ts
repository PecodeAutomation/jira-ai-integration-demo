import { JiraBaseClient } from "./JiraBaseClient";
import { JiraComment } from "./interfaces";

export class JiraCommentService extends JiraBaseClient {
  async addComment(issueKey: string, content: string): Promise<void> {
    await this.handleRequest(
      this.client.post(`/issue/${issueKey}/comment`, {
        body: {
          type: "doc",
          version: 1,
          content: [
            {
              type: "paragraph",
              content: [{ text: content, type: "text" }],
            },
          ],
        },
      })
    );
  }

  async getComments(issueKey: string): Promise<JiraComment[]> {
    return this.handleRequest(
      this.client.get(`/issue/${issueKey}/comment`)
    );
  }

  async hasExistingAIComment(issueKey: string): Promise<boolean> {
    const lastAIComment = await this.getLastAIComment(issueKey);
    return lastAIComment !== "";
  }

  async getLastAIComment(issueKey: string): Promise<string> {
    const comments = await this.getComments(issueKey);
    const aiComments = comments.filter(
      (comment) =>
        typeof comment.body === "string" &&
        (comment.body.startsWith("**AI-Response:**") ||
          comment.body.includes("**Checklist:**") ||
          comment.body.includes("**Technical analysis of the bug:**") ||
          comment.body.includes("**Architectural solution:**") ||
          comment.body.includes("**AI Estimation:**"))
    );
    return aiComments[aiComments.length - 1]?.body || "";
  }
}