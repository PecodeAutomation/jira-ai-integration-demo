export interface JiraTicketFields {
  summary: string;
  description: {
    type: string;
    version: number;
    content: {
      type: string;
      content: {
        text: string;
        type: string;
      }[];
    }[];
  };
  issuetype: {
    name: "Bug" | "Task" | "Story";
  };
  status?: {
    name: string;
  };
}

export interface TicketAnalysisResult {
  technicalAnalysis?: string;
  qaAnalysis?: string;
  businessAnalysis?: string;
}
