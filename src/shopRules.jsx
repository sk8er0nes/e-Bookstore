const currency = new Intl.NumberFormat("en-SG", {
  style: "currency",
  currency: "SGD",
  currencyDisplay: "code",
});
export const money = (cents) => currency.format(cents / 100);

export const subtotal = (lines) =>
  lines.reduce((total, line) => total + line.priceCents * line.quantity, 0);

