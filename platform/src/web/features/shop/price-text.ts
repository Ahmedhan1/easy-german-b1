/** "23,999 EGP": an amount of an order, with Latin digits in every language. */
export const priceText = (amount: number, unit: string) => `${amount.toLocaleString("en-US")} ${unit}`;
