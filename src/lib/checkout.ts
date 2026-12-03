export type CheckoutValues = { name: string; phone: string; email: string; address: string; area: string; notes: string };
export type CheckoutErrors = Partial<Record<keyof CheckoutValues | "cart", string>>;
export const emptyCheckout: CheckoutValues = { name: "", phone: "", email: "", address: "", area: "", notes: "" };
export const checkoutLimits = { name: 80, email: 120, address: 200, notes: 400 } as const;

/** Delivery areas for the demo. Only used to show the right wording; fees are the same flat rate. */
export const deliveryAreas = ["Lagos Island", "Lagos Mainland", "Lekki and Ajah", "Outside Lagos"] as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateCheckout(values: CheckoutValues, itemCount: number): CheckoutErrors {
  const errors: CheckoutErrors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();
  const address = values.address.trim();
  const digits = phone.replace(/\D/g, "");

  if (itemCount === 0) errors.cart = "Your cart is empty. Add something from the shop first.";
  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > checkoutLimits.name) errors.name = "That name is too long.";
  if (!phone) errors.phone = "Please enter a phone number.";
  else if (!/^[+\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) errors.phone = "Please enter a valid phone number, for example +234 705 987 6929.";
  if (email && (!emailPattern.test(email) || email.length > checkoutLimits.email)) errors.email = "That email address doesn't look right.";
  if (address.length < 8) errors.address = "Please enter a delivery address (street and number).";
  else if (address.length > checkoutLimits.address) errors.address = "That address is too long.";
  if (!values.area) errors.area = "Please choose a delivery area.";
  else if (!(deliveryAreas as readonly string[]).includes(values.area)) errors.area = "Please choose an area from the list.";
  if (values.notes.trim().length > checkoutLimits.notes) errors.notes = `Please keep this under ${checkoutLimits.notes} characters.`;
  return errors;
}
