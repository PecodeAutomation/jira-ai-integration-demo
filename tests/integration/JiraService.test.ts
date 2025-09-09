import { JiraService } from "../../src/services/jira/JiraService";
import axios from "axios";
import MockAdapter from "axios-mock-adapter";

describe("JiraService Integration", () => {
  let jiraService: JiraService;
  let mockAxios: MockAdapter;

  beforeEach(() => {
    jiraService = new JiraService();
    mockAxios = new MockAdapter(axios);
    
    process.env.JIRA_BASE_URL = "https://test.atlassian.net";
    process.env.JIRA_EMAIL = "test@example.com";
    process.env.JIRA_API_TOKEN = "test-token";
  });

  afterEach(() => {
    mockAxios.restore();
  });

  it("should get issue successfully", async () => {
    const mockIssue = {
      key: "TEST-123",
      fields: {
        summary: "Test Issue",
        description: "Test description"
      }
    };

    mockAxios.onGet("/rest/api/3/issue/TEST-123").reply(200, mockIssue);

    const result = await jiraService.issues.getIssue("TEST-123");
    expect(result).toEqual(mockIssue);
  });

  it("should handle API errors gracefully", async () => {
    mockAxios.onGet("/rest/api/3/issue/TEST-123").reply(404, { error: "Not found" });

    await expect(jiraService.issues.getIssue("TEST-123")).rejects.toThrow();
  });

  it("should check for existing AI comments", async () => {
    const mockComments = {
      comments: [
        { body: "Regular comment" },
        { body: "**AI-Response:** Test checklist" }
      ]
    };

    mockAxios.onGet("/rest/api/3/issue/TEST-123/comment").reply(200, mockComments);

    const hasComment = await jiraService.comments.hasExistingAIComment("TEST-123");
    expect(hasComment).toBe(true);
  });

  it("should return false when no AI comments exist", async () => {
    const mockComments = {
      comments: [
        { body: "Regular comment" },
        { body: "Another regular comment" }
      ]
    };

    mockAxios.onGet("/rest/api/3/issue/TEST-123/comment").reply(200, mockComments);

    const hasComment = await jiraService.comments.hasExistingAIComment("TEST-123");
    expect(hasComment).toBe(false);
  });
});