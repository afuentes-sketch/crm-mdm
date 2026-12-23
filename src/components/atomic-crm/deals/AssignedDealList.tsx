import { Plus } from "lucide-react";
import { useGetIdentity, useTranslate } from "ra-core";
import { Link } from "react-router";
import { List } from "@/components/admin/list";
import { SearchInput } from "@/components/admin/search-input";
import { Button } from "@/components/ui/button";

import { TopToolbar } from "../layout/TopToolbar";
import { ASSIGNED_DEALS_PATH, DealBasePathProvider } from "./dealBasePath";
import { DealLayout } from "./DealList";

/**
 * The deal board limited to the deals the signed-in user is in charge of:
 * each salesperson sees what they bring.
 */
export const AssignedDealList = () => {
  const { identity } = useGetIdentity();
  if (!identity) return null;

  return (
    <DealBasePathProvider value={ASSIGNED_DEALS_PATH}>
      <List
        resource="deals"
        // Own filters, so the full board keeps its own search and filters
        storeKey="deals.assigned"
        disableSyncWithLocation
        perPage={100}
        filter={{ "archived_at@is": null, sales_id: identity.id }}
        title={false}
        sort={{ field: "index", order: "DESC" }}
        filters={[<SearchInput key="q" source="q" alwaysOn />]}
        actions={<AssignedDealActions />}
        pagination={null}
      >
        <DealLayout />
      </List>
    </DealBasePathProvider>
  );
};

const AssignedDealActions = () => {
  const translate = useTranslate();
  return (
    <TopToolbar>
      <Button
        nativeButton={false}
        render={<Link to={`${ASSIGNED_DEALS_PATH}/create`} />}
      >
        <Plus />
        {translate("resources.deals.action.new")}
      </Button>
    </TopToolbar>
  );
};
