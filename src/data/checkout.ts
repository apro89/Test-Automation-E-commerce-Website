/**
 * Fixed checkout form data for tests (no PII in repo; use for demo only).
 */
export interface CheckoutFormData {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const checkoutFormData: CheckoutFormData = {
  firstName: "Alex",
  lastName: "Pro",
  postalCode: "12345",
};
