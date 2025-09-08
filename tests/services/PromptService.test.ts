import { PromptService } from "../../src/services/prompts/PromptService";
import { docxService } from "../../src/services/docx";

jest.mock("../../src/services/docx");

describe("PromptService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should generate bug analysis prompt", async () => {
    (docxService.getContent as jest.Mock).mockResolvedValue(
      "Mock documentation content"
    );

    const prompt = await PromptService.getBugAnalysisPrompt(
      "Test bug",
      "Test description"
    );

    expect(prompt).toContain("Analyze the technical cause of the bug");
    expect(prompt).toContain("Test bug");
    expect(prompt).toContain("Mock documentation content");
    expect(docxService.getContent).toHaveBeenCalledWith("Dcumentation.docx");
  });

  it("should generate checklist prompt", async () => {
    (docxService.getContent as jest.Mock).mockResolvedValue(
      "Mock tasks content"
    );

    const prompt = await PromptService.getChecklistPrompt(
      "Test task",
      "Test description"
    );

    expect(prompt).toContain("Checklist for QA");
    expect(prompt).toContain("Test task");
    expect(prompt).toContain("Core Functionality:");
    expect(docxService.getContent).toHaveBeenCalledWith(
      "tasksRequirements.docx"
    );
  });

  it("should generate complexity analysis prompt", async () => {
    (docxService.getContent as jest.Mock).mockResolvedValue(
      "Mock docs content"
    );

    const prompt = await PromptService.getComplexityAnalysisPrompt(
      "Test story",
      "Test description"
    );

    expect(prompt).toContain(
      "Analyze technical complexity and business impact"
    );
    expect(prompt).toContain("Return ONLY JSON format");
    expect(prompt).toContain("Technical complexity (1-5)");
  });
});
