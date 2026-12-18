// 2450 becomes "RM 2,450" and 50.5 becomes "RM 50.50".
// \u00A0 is a space that keeps the number on the same line as "RM".
export function formatRm(amount: number) {
  const [ringgit, sen] = amount.toFixed(2).split(".");
  const withCommas = ringgit.replace(/\B(?=(\d{3})+$)/g, ",");
  return `RM\u00A0${withCommas}${sen === "00" ? "" : `.${sen}`}`;
}

// "50.50" becomes 50.5. Returns undefined when the text is not an amount of money.
export function parseAmount(text: string) {
  const clean = text.trim();
  if (!/^\d+(\.\d{1,2})?$/.test(clean) || Number(clean) === 0) return undefined;
  return Number(clean);
}
