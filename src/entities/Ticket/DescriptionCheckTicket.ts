import { BaseTicket } from "./BaseTicket";

export class DescriptionCheckTicket extends BaseTicket {
  async analyze() {
    const { description } = await this.getTicketData();

    const messages: string[] = [];

    if (!description || description.trim() === "") {
      messages.push("Ticket description is missing.");
    } else {
      messages.push("Description exists.");
    }

    const acceptanceCriteriaFound = description
      ? description.toLowerCase().includes("acceptance criteria")
      : false;

    if (!acceptanceCriteriaFound) {
      messages.push("Acceptance criteria not found in description.");
    } else {
      messages.push("Acceptance criteria found.");
    }
    const comment = messages.join("\n");

    await this.jiraService.addComment(this.issueKey, comment);
  }
}
