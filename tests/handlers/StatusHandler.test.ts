import { StatusHandler } from "../../src/entities/Handlers/StatusHandler";
import { JiraService } from "../../src/services/jira/JiraService";
import { IssueAnalyzer } from "../../src/controllers/IssueAnalyzer";

jest.mock("../../src/services/jira/JiraService");
jest.mock("../../src/controllers/IssueAnalyzer");

describe("StatusHandler", () => {
  const mockJiraService = new JiraService() as jest.Mocked<JiraService>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should handle status change to Ready for QA", async () => {
    const reqBody = {
      issue: { key: "TEST-123" },
      changelog: {
        items: [
          {
            field: "status",
            toString: "Ready for QA",
            fromString: "In Progress",
          },
        ],
      },
    };

    jest.spyOn(mockJiraService.comments, "hasExistingAIComment").mockResolvedValue(true);

    const result = await StatusHandler.handle(reqBody);

    expect(result.status).toBe(200);
    expect(IssueAnalyzer.executeAnalysis).toHaveBeenCalledWith("TEST-123");
  });

  it("should ignore non-Ready for QA status changes", async () => {
    const reqBody = {
      issue: { key: "TEST-123" },
      changelog: {
        items: [
          { field: "status", toString: "In Progress", fromString: "To Do" },
        ],
      },
    };

    const result = await StatusHandler.handle(reqBody);

    expect(result.status).toBe(200);
    expect(result.message).toContain("Ignored");
    expect(IssueAnalyzer.executeAnalysis).not.toHaveBeenCalled();
  });

  it("should skip when AI comment already exists", async () => {
    const reqBody = {
      issue: { key: "TEST-123" },
      changelog: {
        items: [
          {
            field: "status",
            toString: "Ready for QA",
            fromString: "In Progress",
          },
        ],
      },
    };

    jest.spyOn(mockJiraService.comments, "hasExistingAIComment").mockResolvedValue(true);

    const result = await StatusHandler.handle(reqBody);

    expect(result.status).toBe(200);
    expect(result.message).toContain("already exists");
    expect(IssueAnalyzer.executeAnalysis).not.toHaveBeenCalled();
  });

  it("should handle missing issue key", async () => {
    const reqBody = {
      issue: {},
      changelog: {
        items: [
          {
            field: "status",
            toString: "Ready for QA",
            fromString: "In Progress",
          },
        ],
      },
    };

    const result = await StatusHandler.handle(reqBody);

    expect(result.status).toBe(400);
    expect(result.message).toContain("IssueKey is required");
  });
});
