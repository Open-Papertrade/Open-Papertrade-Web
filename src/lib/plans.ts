// Plans and prices, shared by the pricing page and the signup route so the
// page and the email can never disagree about what a plan costs.

export type PlanId = "cloud" | "self-hosted";

export interface Plan {
  id: PlanId;
  name: string;
  priceUSD: number;
  billing: "per month" | "one-time";
  blurb: string;
  trialDays?: number;
  supportAddon: boolean; // whether "Maintenance & customer support" can be added
}

export const PLANS: Plan[] = [
  {
    id: "cloud",
    name: "Cloud",
    priceUSD: 20,
    billing: "per month",
    blurb: "Hosted for you. Billed every month.",
    supportAddon: false,
  },
  {
    id: "self-hosted",
    name: "Self-hosted",
    priceUSD: 99,
    billing: "one-time",
    blurb: "A lifetime license for your own machine. You pay once, after the free trial.",
    trialDays: 14,
    supportAddon: true,
  },
];

export const SUPPORT = {
  name: "Maintenance & customer support",
  priceUSD: 4,
  billing: "per month",
} as const;

export function findPlan(id: unknown): Plan | undefined {
  return PLANS.find((plan) => plan.id === id);
}

export function formatUSD(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

/** What the visitor signed up for, as label and value rows (summary and email). */
export function planRows(plan: Plan, support: boolean): [string, string][] {
  const rows: [string, string][] = [[plan.name, `${formatUSD(plan.priceUSD)} ${plan.billing}`]];
  if (plan.trialDays) rows.push(["Free trial", `${plan.trialDays} days`]);
  if (support && plan.supportAddon) {
    rows.push([SUPPORT.name, `+${formatUSD(SUPPORT.priceUSD)} ${SUPPORT.billing}`]);
  }
  return rows;
}
