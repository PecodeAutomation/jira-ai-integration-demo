import axios from "axios";

export class JiraBaseClient {
  protected client;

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

  protected async handleRequest<T>(request: Promise<any>): Promise<T> {
    try {
      const response = await request;
      return response.data;
    } catch (error) {
      console.error("Jira API Error:", error);
      throw error;
    }
  }
}
