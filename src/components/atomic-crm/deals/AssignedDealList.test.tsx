import { render } from "vitest-browser-react";
import { page } from "vitest/browser";
import {
  buildCompany,
  buildDeal,
  buildSale,
  StoryWrapper,
} from "@/test/StoryWrapper";

describe("AssignedDealList", () => {
  beforeAll(() => {
    page.viewport(1600, 900);
  });

  it("shows only the deals assigned to the signed-in user, and opens them in place", async () => {
    const screen = await render(
      <StoryWrapper
        data={{
          sales: [
            buildSale({ id: 0 }),
            buildSale({ id: 2, first_name: "Ruben" }),
          ],
          companies: [
            buildCompany({ id: 1, name: "Regio Bandas" }),
            buildCompany({ id: 2, name: "NCH" }),
          ],
          deals: [
            buildDeal({
              id: 1,
              name: "Mine",
              company_id: 1,
              sales_id: 0,
              expected_closing_date: "2027-03-02",
            }),
            buildDeal({ id: 2, name: "Ruben's", company_id: 2, sales_id: 2 }),
          ],
        }}
        initialEntries={["/asignados"]}
      >
        {null}
      </StoryWrapper>,
    );

    await expect.element(screen.getByText("Regio Bandas")).toBeVisible();
    await expect.element(screen.getByText("NCH")).not.toBeInTheDocument();

    await screen.getByText("Regio Bandas").click();

    // The deal opens over the same board, without jumping to the full one
    await expect.element(screen.getByRole("dialog")).toBeVisible();
    // Ruben's deal would show up behind the dialog on the full board
    await expect.element(screen.getByText("NCH")).not.toBeInTheDocument();
  });
});
