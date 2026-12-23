import { createContext, useContext } from "react";

export const DEALS_PATH = "/deals";
export const SALESPERSON_DEALS_PATH = "/por-vendedor";

/**
 * Where the deal board lives, so a card opened from the board by salesperson opens,
 * edits and closes there instead of jumping to the full board.
 */
const DealBasePathContext = createContext(DEALS_PATH);

export const DealBasePathProvider = DealBasePathContext.Provider;

export const useDealBasePath = (): string => useContext(DealBasePathContext);
