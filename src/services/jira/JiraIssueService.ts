import { JiraBaseClient } from "./JiraBaseClient";

export class JiraIssueService extends JiraBaseClient {
  async getIssue(issueKey: string): Promise<any> {
    return this.handleRequest(
      this.client.get(`/issue/${issueKey}`)
    );
  }

  async updateIssueFields(issueKey: string, fields: any): Promise<void> {
    await this.handleRequest(
      this.client.put(`/issue/${issueKey}`, {
        fields: fields,
      })
    );
  }
}