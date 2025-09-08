import { IssueAnalyzer } from "../controllers/IssueAnalyzer";
import * as dotenv from "dotenv";
dotenv.config();

const issueKey = process.argv[2];
if (!issueKey) {
  console.log("Usage: ts-node scripts/index.ts <ISSUE_KEY>");
  process.exit(1);
}

IssueAnalyzer.executeAnalysis(issueKey)
  .then(() => console.log("✅ Successfully completed"))
  .catch((err) => {
    console.error("❌ Error:", err.message);
    process.exit(1);
  });
