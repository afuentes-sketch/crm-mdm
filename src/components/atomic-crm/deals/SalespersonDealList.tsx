import { Plus } from "lucide-react";
import {
  ListContextProvider,
  useGetIdentity,
  useListContext,
  useLocaleState,
  useTranslate,
} from "ra-core";
import { Link } from "react-router";
import { List } from "@/components/admin/list";
import { SearchInput } from "@/components/admin/search-input";
import { Button } from "@/components/ui/button";

import { getSaleName, useSalesById } from "../followup/useFollowUpData";
import { TopToolbar } from "../layout/TopToolbar";
import type { Deal } from "../types";
import { DealBasePathProvider, SALESPERSON_DEALS_PATH } from "./dealBasePath";
import { formatTotalsByCurrency } from "./dealCurrency";
import { DealLayout } from "./DealList";
import { DealListContent } from "./DealListContent";

const UNASSIGNED = "unassigned";

/** All the deals, with one status board per salesperson. */
export const SalespersonDealList = () => (
  <DealBasePathProvider value={SALESPERSON_DEALS_PATH}>
    <List
      resource="deals"
      // Own search, so the full board keeps its own filters
      storeKey="deals.by_salesperson"
      disableSyncWithLocation
      perPage={500}
      filter={{ "archived_at@is": null }}
      title={false}
      sort={{ field: "index", order: "DESC" }}
      filters={[<SearchInput key="q" source="q" alwaysOn />]}
      actions={<SalespersonDealActions />}
      pagination={null}
    >
      <DealLayout board={<SalespersonBoards />} />
    </List>
  </DealBasePathProvider>
);

const SalespersonBoards = () => {
  const listContext = useListContext<Deal>();
  const translate = useTranslate();
  const [locale = "en"] = useLocaleState();
  const { identity } = useGetIdentity();
  const salesById = useSalesById();
  const deals = listContext.data ?? [];

  const dealsByOwner = new Map<string, Deal[]>();
  for (const deal of deals) {
    const owner = deal.sales_id == null ? UNASSIGNED : String(deal.sales_id);
    dealsByOwner.set(owner, [...(dealsByOwner.get(owner) ?? []), deal]);
  }
  const nameOf = (owner: string) =>
    owner === UNASSIGNED
      ? translate("crm.sales_board.unassigned")
      : getSaleName(salesById[owner]);
  // The signed-in user first, then by name, deals without anyone last
  const owners = [...dealsByOwner.keys()].sort((a, b) => {
    const rank = (owner: string) =>
      owner === String(identity?.id) ? 0 : owner === UNASSIGNED ? 2 : 1;
    return rank(a) - rank(b) || nameOf(a).localeCompare(nameOf(b));
  });

  if (listContext.isPending) return null;

  if (!owners.length) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        {translate("crm.sales_board.none_found")}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {owners.map((owner) => {
        const ownerDeals = dealsByOwner.get(owner) ?? [];
        return (
          <section key={owner} aria-label={nameOf(owner)}>
            <h2 className="mb-3 text-lg font-semibold">
              {nameOf(owner)}{" "}
              <span className="text-sm font-normal text-muted-foreground">
                {translate("crm.sales_board.count", {
                  smart_count: ownerDeals.length,
                })}{" "}
                · {formatTotalsByCurrency(ownerDeals, locale)}
              </span>
            </h2>
            <ListContextProvider
              value={{
                ...listContext,
                data: ownerDeals,
                total: ownerDeals.length,
              }}
            >
              <DealListContent />
            </ListContextProvider>
          </section>
        );
      })}
    </div>
  );
};

const SalespersonDealActions = () => {
  const translate = useTranslate();
  return (
    <TopToolbar>
      <Button
        nativeButton={false}
        render={<Link to={`${SALESPERSON_DEALS_PATH}/create`} />}
      >
        <Plus />
        {translate("resources.deals.action.new")}
      </Button>
    </TopToolbar>
  );
};
