// Plans and prices, shared by the pricing page and the signup route so the
// page and the email can never disagree about what a plan costs.

export type PlanId = "monthly" | "self-hosted";

export interface Plan {
  id: PlanId;
  name: string;
  priceINR: number;
  billing: "per month" | "one-time";
  blurb: string;
  trialDays?: number;
  supportAddon: boolean; // whether "Maintenance & customer support" can be added
}

export const PLANS: Plan[] = [
  {
    id: "monthly",
    name: "Monthly subscription",
    priceINR: 1800,
    billing: "per month",
    blurb: "Billed every month.",
    supportAddon: false,
  },
  {
    id: "self-hosted",
    name: "Self-hosted",
    priceINR: 16000,
    billing: "one-time",
    blurb: "A lifetime license for your own machine. You pay once, after the free trial.",
    trialDays: 14,
    supportAddon: true,
  },
];

export const SUPPORT = {
  name: "Maintenance & customer support",
  priceINR: 500,
  billing: "per month",
} as const;

export function findPlan(id: unknown): Plan | undefined {
  return PLANS.find((plan) => plan.id === id);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/** What the visitor signed up for, as label and value rows (summary and email). */
export function planRows(plan: Plan, support: boolean): [string, string][] {
  const rows: [string, string][] = [[plan.name, `${formatINR(plan.priceINR)} ${plan.billing}`]];
  if (plan.trialDays) rows.push(["Free trial", `${plan.trialDays} days`]);
  if (support && plan.supportAddon) {
    rows.push([SUPPORT.name, `+${formatINR(SUPPORT.priceINR)} ${SUPPORT.billing}`]);
  }
  return rows;
}
