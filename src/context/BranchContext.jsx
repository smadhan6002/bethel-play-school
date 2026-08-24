import { createContext, useContext, useState, useCallback } from "react";
import { BRANCHES } from "../data/school";

// ============================================================
//  BRANCH CONTEXT
//  Provides the currently selected branch data to all components.
//  Default: "mudichur"
//  Persists selection in localStorage so refresh keeps the branch.
// ============================================================

const BranchContext = createContext(null);

const STORAGE_KEY = "blossom_bud_branch";

function getInitialBranch() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && BRANCHES[saved]) return saved;
  } catch {
    // localStorage not available
  }
  return "mudichur";
}

export function BranchProvider({ children }) {
  const [branchId, setBranchId] = useState(getInitialBranch);

  const selectBranch = useCallback((id) => {
    if (!BRANCHES[id]) return;
    setBranchId(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // localStorage not available
    }
  }, []);

  const branch = BRANCHES[branchId];

  return (
    <BranchContext.Provider value={{ branch, branchId, selectBranch, BRANCHES }}>
      {children}
    </BranchContext.Provider>
  );
}

/**
 * useBranch() — hook for branch-aware components.
 *
 * Returns:
 *   branch      — the full branch data object for the selected branch
 *   branchId    — "mudichur" | "tambaram"
 *   selectBranch(id) — function to switch branches
 *   BRANCHES    — the full branches map (for iteration)
 */
export function useBranch() {
  const ctx = useContext(BranchContext);
  if (!ctx) {
    throw new Error("useBranch must be used within a BranchProvider");
  }
  return ctx;
}
