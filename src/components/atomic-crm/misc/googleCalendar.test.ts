import { getGoogleCalendarUrl } from "./googleCalendar";

const paramsOf = (url: string | null) => new URL(url ?? "").searchParams;

describe("getGoogleCalendarUrl", () => {
  it("creates an all-day event for a date without time", () => {
    const params = paramsOf(
      getGoogleCalendarUrl({ title: "Call IDMA", date: "2026-12-31" }),
    );

    expect(params.get("action")).toBe("TEMPLATE");
    expect(params.get("text")).toBe("Call IDMA");
    // Google's end date is exclusive, and it rolls over to the next year
    expect(params.get("dates")).toBe("20261231/20270101");
  });

  it("creates a one-hour event at the task's time", () => {
    const params = paramsOf(
      getGoogleCalendarUrl({
        title: "Visit",
        date: "2026-12-17T16:30:00.000Z",
        details: "Bring the quote",
      }),
    );

    expect(params.get("dates")).toBe("20261217T163000Z/20261217T173000Z");
    expect(params.get("details")).toBe("Bring the quote");
  });

  it("returns null when the date cannot be read", () => {
    expect(getGoogleCalendarUrl({ title: "x", date: "soon" })).toBeNull();
  });
});
