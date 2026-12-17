// demo.ts — deterministic offline demo for ARA 1289.
import { simulate, DEMO_INPUT } from "./simulador.ts";
import type { Simulation } from "./simulador.ts";

export function executarDemo(): Simulation {
  return simulate(DEMO_INPUT);
}

export function relatorioDemo(s: Simulation, lang = "en"): string {
  const title = lang === "pt"
    ? "ARA 1289 — Simulador de Projetos Comerciais (demo, 2026-12-17)"
    : lang === "es"
      ? "ARA 1289 — Simulador de Proyectos Comerciales (demo, 2026-12-17)"
      : "ARA 1289 — Commercial Projects Simulator (demo, 2026-12-17)";
  const lines = [title + " · " + s.input.name];
  for (const sc of s.scenarios) {
    lines.push("- " + sc.key.padEnd(12) + " weeks " + sc.weeks.toFixed(1) +
      " total cost " + sc.total_cost.toFixed(0) + " margin " + sc.margin.toFixed(0) +
      " (" + sc.margin_pct.toFixed(1) + "%) budget-use " + sc.budget_use_pct.toFixed(1) +
      "% " + (sc.within_budget ? "within" : "OVER"));
  }
  lines.push("break-even revenue " + s.break_even_revenue.toFixed(0) +
    " · max weeks within budget " + s.max_weeks_within_budget +
    " · sensitivity " + s.sensitivity.map((x) => (x.delta_weeks >= 0 ? "+" : "") +
      x.delta_weeks + "w:" + x.total_cost.toFixed(0)).join(" "));
  return lines.join("\n") + "\n";
}
