import { MockAIService } from "../../src/entities/AI/MockAIService";

describe("MockAIService", () => {
  let mockAIService: MockAIService;

  beforeEach(() => {
    mockAIService = new MockAIService();
    console.log = jest.fn(); // Mock console.log
  });

  it("should generate mock response", async () => {
    const prompt = "Test prompt";
    const response = await mockAIService.generateResponse(prompt);

    expect(response).toHaveProperty("content");
    expect(console.log).toHaveBeenCalledWith(
      "[MockAIService] Prompt received:",
      prompt
    );

    // Verify JSON format
    const parsedContent = JSON.parse(response.content);
    expect(parsedContent).toHaveProperty("priority");
    expect(parsedContent).toHaveProperty("complexity");
    expect(parsedContent).toHaveProperty("storyPoints");
    expect(parsedContent).toHaveProperty("explanation");
  });

  it("should handle invalid JSON in tests", async () => {
    // This test ensures our mock always returns valid JSON
    const response = await mockAIService.generateResponse("test");

    expect(() => JSON.parse(response.content)).not.toThrow();
  });
});
