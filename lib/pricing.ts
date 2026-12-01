import type { PricingDisplayMode, ServicePackage } from "./types";

function formatCurrency(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString("en-US")}`;
  }
}

export function formatPackagePrice(
  pkg: Pick<
    ServicePackage,
    | "pricing_display_mode"
    | "price_amount"
    | "price_max_amount"
    | "currency"
    | "billing_period"
  >
): { label: string; sublabel: string | null } {
  const mode: PricingDisplayMode = pkg.pricing_display_mode;
  const amount = pkg.price_amount;
  const maxAmount = pkg.price_max_amount;
  const currency = pkg.currency || "USD";
  const period = pkg.billing_period ? ` / ${pkg.billing_period}` : "";

  if (mode === "custom_quote" || amount === null || amount === undefined) {
    return {
      label: "Custom quote",
      sublabel: "Scoped after consultation",
    };
  }

  switch (mode) {
    case "fixed":
      return {
        label: `${formatCurrency(amount, currency)}${period}`,
        sublabel: "Fixed project scope",
      };
    case "starting_at":
      return {
        label: `Starting at ${formatCurrency(amount, currency)}${period}`,
        sublabel: "Final scope confirmed after discovery",
      };
    case "monthly_retainer":
      return {
        label: `${formatCurrency(amount, currency)} / month`,
        sublabel: "Ongoing retainer",
      };
    case "price_range":
      if (maxAmount !== null && maxAmount !== undefined && maxAmount > amount) {
        return {
          label: `${formatCurrency(amount, currency)} – ${formatCurrency(maxAmount, currency)}${period}`,
          sublabel: "Typical investment range",
        };
      }
      return {
        label: `Starting at ${formatCurrency(amount, currency)}${period}`,
        sublabel: "Typical investment range",
      };
    default:
      return {
        label: "Custom quote",
        sublabel: "Scoped after consultation",
      };
  }
}
