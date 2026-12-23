import { render } from "vitest-browser-react";
import { page } from "vitest/browser";
import {
  buildCompany,
  buildDeal,
  buildSale,
  StoryWrapper,
} from "@/test/StoryWrapper";

const renderBoard = () =>
  render(
    <StoryWrapper
      data={{
        sales: [
          buildSale({ id: 0, first_name: "Andres", last_name: "Fuentes" }),
          buildSale({ id: 2, first_name: "Ruben", last_name: "Ramos" }),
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
      initialEntries={["/por-vendedor"]}
    >
      {null}
    </StoryWrapper>,
  );

describe("SalespersonDealList", () => {
  beforeAll(() => {
    page.viewport(1600, 900);
  });

  it("shows every deal on a separate board per salesperson", async () => {
    const screen = await renderBoard();

    const mine = screen.getByRole("region", { name: "Andres Fuentes" });
    const rubens = screen.getByRole("region", { name: "Ruben Ramos" });
    await expect.element(mine.getByText("Regio Bandas")).toBeVisible();
    await expect.element(mine.getByText("NCH")).not.toBeInTheDocument();
    await expect.element(rubens.getByText("NCH")).toBeVisible();
    await expect
      .element(rubens.getByText("Regio Bandas"))
      .not.toBeInTheDocument();
  });

  it("opens a deal over the same page", async () => {
    const screen = await renderBoard();

    await screen.getByText("Regio Bandas").click();

    await expect.element(screen.getByRole("dialog")).toBeVisible();
    // Ruben's board stays behind the dialog (hidden from roles by the modal)
    await expect.element(screen.getByText("NCH")).toBeInTheDocument();
  });
});
