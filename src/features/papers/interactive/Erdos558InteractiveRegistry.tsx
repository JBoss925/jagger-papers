import type { ReactNode } from "react";
import RamseyColoringExplorer from "./RamseyColoringExplorer";
import FrontierAsymptoticsExplorer from "./FrontierAsymptoticsExplorer";
import SymmetricGHVerifier from "./SymmetricGHVerifier";
import LeanVerificationDAG from "./LeanVerificationDAG";

/**
 * Returns any custom interactive figure anchored after `(slug, sectionId, blockIndex)`.
 * Keeps `@jagger-ui/types/content` untouched while letting rich interactive visualizations
 * live cleanly at their exact narrative beat inside `PaperPage.tsx`.
 */
export function renderInteractiveAfterBlock(
  slug: string,
  sectionId: string,
  blockIndex: number,
): ReactNode {
  if (slug !== "erdos-558") return null;

  if (sectionId === "party-coloring-puzzle" && blockIndex === 6) {
    return <RamseyColoringExplorer key="e558-interactive-coloring" />;
  }
  if (sectionId === "algebraic-lower-bounds" && blockIndex === 4) {
    return <FrontierAsymptoticsExplorer key="e558-interactive-frontier" />;
  }
  if (sectionId === "symmetric-gh-breakthrough" && blockIndex === 6) {
    return <SymmetricGHVerifier key="e558-interactive-gh" />;
  }
  if (sectionId === "verification-and-open-frontiers" && blockIndex === 2) {
    return <LeanVerificationDAG key="e558-interactive-dag" />;
  }

  return null;
}
