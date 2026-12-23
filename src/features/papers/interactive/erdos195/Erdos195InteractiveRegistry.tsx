import type { ReactNode } from "react";
import ContinuousBitflipLab from "./ContinuousBitflipLab";
import DigraphExtinctionLab from "./DigraphExtinctionLab";
import LanglandsKnowledgeGraphExplorer from "./LanglandsKnowledgeGraphExplorer";
import Lean195VerificationDAG from "./Lean195VerificationDAG";

/**
 * Anchors the 4 custom Erdős Problem #195 interactive laboratories at their exact
 * narrative beats inside `PaperPage.tsx`.
 */
export function renderErdos195InteractiveAfterBlock(
  slug: string,
  sectionId: string,
  blockIndex: number,
): ReactNode {
  if (slug !== "erdos-195") return null;

  if (sectionId === "continuous-bitflip-and-mixed-radix" && blockIndex === 8) {
    return <ContinuousBitflipLab key="e195-interactive-continuous" />;
  }
  if (sectionId === "forced-digraph-and-cegar" && blockIndex === 6) {
    return <DigraphExtinctionLab key="e195-interactive-digraph" />;
  }
  if (sectionId === "langlands-knowledge-graph" && blockIndex === 3) {
    return <LanglandsKnowledgeGraphExplorer key="e195-interactive-kg" />;
  }
  if (sectionId === "verification-and-frontier" && blockIndex === 2) {
    return <Lean195VerificationDAG key="e195-interactive-dag" />;
  }

  return null;
}
