// simulador.ts — core of ARA 1289 Commercial Projects Simulator.
// Scenario arithmetic for commercial projects: optimistic/base/pessimistic
// total cost, margin, budget fit, deadline sensitivity, break-even.

export interface ScenarioInput {
  name: string;
  budget: number;
  weeks: number;
  team: number;
  weeklyCost: number; // per person per week
  fixedCosts: number;
  expectedRevenue: number;
}

export interface Scenario {
  key: string;
  weeks: number;
  total_cost: number;
  revenue: number;
  margin: number;
  margin_pct: number;
  budget_use_pct: number;
  within_budget: boolean;
}

export interface Simulation {
  agent: string;
  date: string;
  input: ScenarioInput;
  scenarios: Scenario[];
  sensitivity: { delta_weeks: number; weeks: number; total_cost: number }[];
  break_even_revenue: number;
  max_weeks_within_budget: number;
}

export class ErroSimulador extends Error {}

const round2 = (v: number): number => Math.round(v * 100) / 100;
const round1 = (v: number): number => Math.round(v * 10) / 10;

function num(v: unknown, field: string): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroSimulador(field + " must be a finite number");
  return v;
}

export function validate(raw: unknown): ScenarioInput {
  if (typeof raw !== "object" || raw === null)
    throw new ErroSimulador("scenario must be a JSON object");
  const o = raw as Record<string, unknown>;
  const input: ScenarioInput = {
    name: typeof o.name === "string" && o.name ? o.name : "Project",
    budget: num(o.budget, "budget"),
    weeks: num(o.weeks, "weeks"),
    team: num(o.team, "team"),
    weeklyCost: num(o.weeklyCost, "weeklyCost"),
    fixedCosts: o.fixedCosts === undefined ? 0 : num(o.fixedCosts, "fixedCosts"),
    expectedRevenue: num(o.expectedRevenue, "expectedRevenue"),
  };
  if (input.budget <= 0) throw new ErroSimulador("budget must be > 0");
  if (input.weeks < 1 || input.weeks > 260) throw new ErroSimulador("weeks must be 1..260");
  if (input.team < 1 || input.team > 1000) throw new ErroSimulador("team must be 1..1000");
  if (input.weeklyCost < 0 || input.fixedCosts < 0 || input.expectedRevenue < 0)
    throw new ErroSimulador("costs and revenue must be >= 0");
  return input;
}

const DEFS: [string, number, number, number][] = [
  ["optimistic", 0.85, 0.92, 1.08],
  ["base", 1, 1, 1],
  ["pessimistic", 1.3, 1.12, 0.88],
];

export function simulate(raw: unknown): Simulation {
  const p = validate(raw);
  const scenarios: Scenario[] = DEFS.map(([key, weekF, costF, revF]) => {
    const weeks = round1(p.weeks * weekF);
    const total = round2(p.team * weeks * p.weeklyCost * costF + p.fixedCosts);
    const revenue = round2(p.expectedRevenue * revF);
    return {
      key, weeks, total_cost: total, revenue,
      margin: round2(revenue - total),
      margin_pct: revenue > 0 ? round1((revenue - total) / revenue * 100) : 0,
      budget_use_pct: round1(total / p.budget * 100),
      within_budget: total <= p.budget,
    };
  });
  const sensitivity = [-4, -2, 0, 2, 4, 8].map((dw) => {
    const weeks = Math.max(1, p.weeks + dw);
    return { delta_weeks: dw, weeks,
      total_cost: round2(p.team * weeks * p.weeklyCost + p.fixedCosts) };
  });
  const weeklyBurn = p.team * p.weeklyCost;
  return {
    agent: "ara1289", date: "2026-12-17", input: p, scenarios, sensitivity,
    break_even_revenue: scenarios[1].total_cost,
    max_weeks_within_budget: weeklyBurn > 0
      ? Math.max(0, Math.floor((p.budget - p.fixedCosts) / weeklyBurn)) : 0,
  };
}

export const DEMO_INPUT: ScenarioInput = {
  name: "Nova Checkout Relaunch", budget: 180000, weeks: 14, team: 6,
  weeklyCost: 1800, fixedCosts: 22000, expectedRevenue: 260000,
};
