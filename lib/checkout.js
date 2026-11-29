// Demo delivery options. Fees are placeholders until Vektar confirms them.
export const FREE_DELIVERY_FROM = 50000;

export const deliveryOptions = [
  { id: "pickup", label: "Pickup — Prime Mall, Bodija", eta: "Ready same day", fee: 0 },
  { id: "ibadan", label: "Delivery within Ibadan", eta: "1–2 business days", fee: 2500 },
  { id: "lagos-abuja", label: "Delivery to Lagos or Abuja", eta: "2–3 business days", fee: 5000 },
  { id: "other", label: "Delivery to other states", eta: "3–7 business days", fee: 6500 },
];

export const paymentOptions = [
  { id: "card", label: "Debit card", note: "Visa, Mastercard, Verve" },
  { id: "transfer", label: "Bank transfer", note: "Pay to Vektar's account" },
  { id: "on-arrival", label: "Pay on pickup / delivery", note: "Cash or POS" },
];

export function deliveryFee(optionId, subtotal) {
  const opt = deliveryOptions.find((o) => o.id === optionId);
  if (!opt) return 0;
  return subtotal >= FREE_DELIVERY_FROM ? 0 : opt.fee;
}
