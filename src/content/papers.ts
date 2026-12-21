import { sourceDocuments } from "@jagger-ui/content/sourceDocuments";
import { makeEssay } from "./editorial";
import { nflRulebookVerificationPaper } from "./standalonePapers/nflRulebookVerification";
import { bossRushPaper } from "./standalonePapers/bossRush";
import { pipsNetPaper } from "./standalonePapers/pipsNet";

export { sourceDocuments };
export const standalonePapers = [
  nflRulebookVerificationPaper,
  bossRushPaper,
  pipsNetPaper,
];
export const papers = [...standalonePapers, ...sourceDocuments.map(makeEssay)];

export function getPaperBySlug(slug: string | undefined) {
  return papers.find((paper) => paper.slug === slug);
}
