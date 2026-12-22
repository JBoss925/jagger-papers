import { sourceDocuments } from "@jagger-ui/content/sourceDocuments";
import { makeEssay } from "./editorial";
import { erdos195Paper } from "./standalonePapers/erdos195";
import { erdos273Paper } from "./standalonePapers/erdos273";
import { erdos558Paper } from "./standalonePapers/erdos558";
import { nflRulebookVerificationPaper } from "./standalonePapers/nflRulebookVerification";
import { bossRushPaper } from "./standalonePapers/bossRush";
import { pipsNetPaper } from "./standalonePapers/pipsNet";

export { sourceDocuments };
export const standalonePapers = [
  erdos195Paper,
  erdos273Paper,
  erdos558Paper,
  nflRulebookVerificationPaper,
  bossRushPaper,
  pipsNetPaper,
];
export const papers = [...standalonePapers, ...sourceDocuments.map(makeEssay)];

export function getPaperBySlug(slug: string | undefined) {
  return papers.find((paper) => paper.slug === slug);
}
