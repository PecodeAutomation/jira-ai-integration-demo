import axios from "axios";
import { JiraComment } from "./interfaces";

export class JiraService {
  private client;

  constructor() {
    this.client = axios.create({
      baseURL: `${process.env.JIRA_BASE_URL}/rest/api/3`,
      auth: {
        username: process.env.JIRA_EMAIL!,
        password: process.env.JIRA_API_TOKEN!,
      },
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
  }

  async getIssue(issueKey: string) {
    try {
      const response = await this.client.get(`/issue/${issueKey}`);
      return response.data;
    } catch (error) {
      console.error("Jira API Error:", error);
      throw error;
    }
  }

  async addComment(issueKey: string, content: string) {
    await this.client.post(`/issue/${issueKey}/comment`, {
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
    });
  }

  async hasExistingAIComment(issueKey: string): Promise<boolean> {
    const lastAIComment = await this.getLastAIComment(issueKey);
    return lastAIComment !== "";
  }

  async getLastAIComment(issueKey: string): Promise<string> {
    const response = await this.client.get<{ comments: JiraComment[] }>(
      `/issue/${issueKey}/comment`
    );
    const comments = response.data.comments;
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

  async updateIssueFields(issueKey: string, fields: any) {
    await this.client.put(`/issue/${issueKey}`, {
      fields: fields,
    });
  }
}
