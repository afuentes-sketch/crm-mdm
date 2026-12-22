import { render } from "vitest-browser-react";
import { page } from "vitest/browser";
import {
  buildCompany,
  buildContact,
  buildDeal,
  StoryWrapper,
} from "@/test/StoryWrapper";

describe("DealCard", () => {
  beforeAll(() => {
    page.viewport(1600, 900);
  });

  it("shows the company and the contact instead of the project name", async () => {
    const screen = await render(
      <StoryWrapper
        data={{
          companies: [buildCompany({ id: 1, name: "Regio Bandas" })],
          contacts: [
            buildContact({ id: 1, first_name: "Thyana", last_name: "Lopez" }),
          ],
          deals: [
            buildDeal({
              id: 1,
              name: "L-shaped conveyor for the mill",
              company_id: 1,
              contact_ids: [1],
              stage: "follow-up",
            }),
          ],
        }}
        initialEntries={["/deals"]}
      >
        {null}
      </StoryWrapper>,
    );

    await expect.element(screen.getByText("Regio Bandas")).toBeVisible();
    await expect.element(screen.getByText("Thyana Lopez")).toBeVisible();
    await expect
      .element(screen.getByText("L-shaped conveyor for the mill"))
      .not.toBeInTheDocument();
  });

  it("falls back to the deal name when the deal has no contact", async () => {
    const screen = await render(
      <StoryWrapper
        data={{
          companies: [buildCompany({ id: 1, name: "NCH" })],
          deals: [
            buildDeal({
              id: 1,
              name: "Spare rollers",
              company_id: 1,
              contact_ids: [],
              stage: "to-quote",
            }),
          ],
        }}
        initialEntries={["/deals"]}
      >
        {null}
      </StoryWrapper>,
    );

    await expect.element(screen.getByText("NCH")).toBeVisible();
    await expect.element(screen.getByText("Spare rollers")).toBeVisible();
  });
});
