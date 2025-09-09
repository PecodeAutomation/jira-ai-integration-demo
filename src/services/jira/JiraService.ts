import { JiraIssueService } from "./JiraIssueService";
import { JiraCommentService } from "./JiraCommentService";

export class JiraService {
  public readonly issues: JiraIssueService;
  public readonly comments: JiraCommentService;

  constructor() {
    this.issues = new JiraIssueService();
    this.comments = new JiraCommentService();
  }
}