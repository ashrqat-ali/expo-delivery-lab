import { formatPrice } from "./formatPrice";

describe("formatPrice", () => {
  it("formats a normal price", () => {
    expect(formatPrice(1999)).toBe("$19.99");
  });
  it("formate is zero price", () => {
    expect(formatPrice(0)).toBe("$0.00");
  });
  it("formate is negative price", () => {
    expect(formatPrice(-1999)).toBe("-$19.99");
  });
  it("formate is negative zero price", () => {
    expect(formatPrice(-0)).toBe("$0.00");
  });
  it("formats a small amount", () => {
    expect(formatPrice(5)).toBe("$0.05");
  });
  it("breaks typecheck on purpose", () => {
    expect(formatPrice("1999")).toBe("$19.99");
  });
  // add the other three cases here
});
