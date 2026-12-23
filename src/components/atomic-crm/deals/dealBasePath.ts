import { createContext, useContext } from "react";

export const DEALS_PATH = "/deals";
export const ASSIGNED_DEALS_PATH = "/asignados";

/**
 * Where the deal board lives, so a card opened from "Assigned to me" opens,
 * edits and closes there instead of jumping to the full board.
 */
const DealBasePathContext = createContext(DEALS_PATH);

export const DealBasePathProvider = DealBasePathContext.Provider;

export const useDealBasePath = (): string => useContext(DealBasePathContext);
