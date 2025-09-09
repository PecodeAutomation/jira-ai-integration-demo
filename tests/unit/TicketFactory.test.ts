import { IssueFactory } from "../../src/entities/Ticket/IssueFactory";
import { JiraService } from "../../src/services/jira/JiraService";
import { OpenAIService } from "../../src/entities/AI/OpenAIService";
import { BugAnalysisTicket } from "../../src/entities/Ticket/BugAnalysisTicket";
import { TaskChecklistTicket } from "../../src/entities/Ticket/TaskChecklistTicket";
import { ComplexityAnalysisTicket } from "../../src/entities/Ticket/ComplexityAnalysisTicket";

jest.mock("../../src/services/jira/JiraService");
jest.mock("../../src/entities/AI/OpenAIService");

describe("IssueFactory", () => {
  const mockJira = new JiraService();
  const mockAI = new OpenAIService("test-key");
  const issueKey = "TEST-123";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should create BugAnalysisTicket for bug issue type", async () => {
    (mockJira.issues.getIssue as jest.Mock).mockResolvedValue({
      fields: {
        issuetype: { name: "Bug" },
      },
    });

    const ticket = await IssueFactory.generate(mockJira, mockAI, issueKey);
    expect(ticket).toBeInstanceOf(BugAnalysisTicket);
  });

  it("should create TaskChecklistTicket for task issue type", async () => {
    (mockJira.issues.getIssue as jest.Mock).mockResolvedValue({
      fields: {
        issuetype: { name: "Task" },
      },
    });

    const ticket = await IssueFactory.generate(mockJira, mockAI, issueKey);
    expect(ticket).toBeInstanceOf(TaskChecklistTicket);
  });

  it("should create ComplexityAnalysisTicket for story issue type", async () => {
    (mockJira.issues.getIssue as jest.Mock).mockResolvedValue({
      fields: {
        issuetype: { name: "Story" },
      },
    });

    const ticket = await IssueFactory.generate(mockJira, mockAI, issueKey);
    expect(ticket).toBeInstanceOf(ComplexityAnalysisTicket);
  });

  it("should throw error for unsupported issue type", async () => {
    (mockJira.issues.getIssue as jest.Mock).mockResolvedValue({
      fields: {
        issuetype: { name: "Epic" },
      },
    });

    await expect(
      IssueFactory.generate(mockJira, mockAI, issueKey)
    ).rejects.toThrow("No issue handler found for type: Epic");
  });

  it("should handle missing issuetype gracefully", async () => {
    (mockJira.issues.getIssue as jest.Mock).mockResolvedValue({
      fields: {},
    });

    await expect(
      IssueFactory.generate(mockJira, mockAI, issueKey)
    ).rejects.toThrow(
      "Unexpected Jira response: issuetype is missing for TEST-123"
    );
  });
});
