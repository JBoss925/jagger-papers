import type { ReactNode } from "react";
import CoveringSystemPlayground from "./CoveringSystemPlayground";
import CoverTreePrattInspector from "./CoverTreePrattInspector";
import BbmstConservationExplorer from "./BbmstConservationExplorer";
import Lean273VerificationDAG from "./Lean273VerificationDAG";

/**
 * Anchors the 4 custom Erdős Problem #273 interactive laboratories at their exact
 * narrative beats inside `PaperPage.tsx`.
 */
export function renderErdos273InteractiveAfterBlock(
  slug: string,
  sectionId: string,
  blockIndex: number,
): ReactNode {
  if (slug !== "erdos-273") return null;

  if (sectionId === "repeating-alarms-puzzle" && blockIndex === 9) {
    return <CoveringSystemPlayground key="e273-interactive-playground" />;
  }
  if (sectionId === "covertree-and-pratt-kernel" && blockIndex === 7) {
    return <CoverTreePrattInspector key="e273-interactive-tree-pratt" />;
  }
  if (sectionId === "starvation-and-conservation" && blockIndex === 5) {
    return <BbmstConservationExplorer key="e273-interactive-bbmst" />;
  }
  if (sectionId === "verification-and-roadmap" && blockIndex === 2) {
    return <Lean273VerificationDAG key="e273-interactive-dag" />;
  }

  return null;
}
