import { docxService } from "../docx";

export class PromptService {
  static async getBugAnalysisPrompt(summary: string, description: string) {
    const docsContent = await docxService.getContent("Dcumentation.docx");

    return `
      Analyze the technical cause of the bug:
      
       **Documentation Context:** #AI
      ${docsContent}

      Title: ${summary}
      Description: ${description}
      
      Provide a detailed analysis of:
      1. Root cause of the error
      2. Optimal way to fix
      3. How to test the fix (specific test cases)
      4. Possible regression points
    `;
  }

  static async getTaskSolutionPrompt(summary: string, description: string) {
    const docsContent = await docxService.getContent("Dcumentation.docx");

    return `
      Suggest a technical solution for the problem:

      **Documentation Context:**
      ${docsContent}

      Title: ${summary}
      Description: ${description}
      
      Provide a structured answer:
      1. Architectural decisions
      2. Key files/modules to change
      3. Implementation risks
      4. Optimal development approach
      5. Estimated execution time
    `;
  }

  static async getChecklistPrompt(summary: string, description: string) {
    const tasksContent = await docxService.getContent("tasksRequirements.docx");

    return `
    **Checklist for QA**

    **Documentation Context:**
      ${tasksContent}

      Title: ${summary}
      Description: ${description}
      
      **Create a comprehensive QA checklist:**
    
      **Core Functionality:**
      1. Main functionality works correctly
      2. Edge cases handled
      3. Error scenarios tested

      **Cross-Browser Testing** (if web application):
      1. Chrome (latest)
      2. Firefox (latest)
      3. Safari (latest)
      4. Edge (latest)

      **Mobile Testing** (if applicable):
      1. iOS Safari
      2. Android Chrome
      3. Responsive design verified

      **API Testing** (if applicable):
      1. Endpoints return correct status codes
      2. Response validation
      3. Error handling

      **Performance:**
      1. Load time acceptable
      2. No memory leaks

      **Accessibility** (if applicable):
      1. WCAG guidelines compliance
      2. Screen reader compatibility

      **Security** (if applicable):
      1. XSS vulnerability check
      2. SQL injection prevention
    `;
  }

  static async getComplexityAnalysisPrompt(
    summary: string,
    description: string
  ) {
    const docsContent = await docxService.getContent("Documentation.docx");

    return `
    Analyze technical complexity and business impact:

    Documentation Context:
    ${docsContent}

    Issue: ${summary}
    Description: ${description}

    Evaluate:
    1. Technical complexity (1-5):
       - 1: Trivial (CSS changes)
       - 2: Simple (bug fix, minor feature)
       - 3: Medium (new component, API integration)
       - 4: Complex (architecture changes)
       - 5: Very complex (system redesign)

    2. Business impact (1-5):
       - 1: Cosmetic
       - 2: Minor improvement
       - 3: Moderate impact
       - 4: High impact
       - 5: Critical

    3. Story points estimate (Fibonacci sequence):
       - 0.5, 1, 2, 3, 5, 8, 13, 21

    Return ONLY JSON format:
    {
      "priority": number,
      "complexity": number,
      "storyPoints": number,
      "explanation": string
    }
  `;
  }
}
