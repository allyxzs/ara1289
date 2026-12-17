import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { simulate, validate, ErroSimulador, DEMO_INPUT } from "../src/simulador.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo scenarios", () => {
  const s = executarDemo();
  assert.equal(s.scenarios.length, 3);
  const base = s.scenarios[1];
  assert.equal(base.total_cost, 173200);
  assert.equal(base.margin, 86800);
  assert.equal(base.within_budget, true);
  assert.ok(s.scenarios[0].total_cost < base.total_cost);
  assert.ok(s.scenarios[2].total_cost > base.total_cost);
  assert.equal(s.break_even_revenue, 173200);
  assert.equal(s.max_weeks_within_budget, 14);
});

test("sensitivity grows with deadline", () => {
  const s = simulate(DEMO_INPUT);
  assert.equal(s.sensitivity.length, 6);
  for (let i = 1; i < s.sensitivity.length; i++)
    assert.ok(s.sensitivity[i].total_cost > s.sensitivity[i - 1].total_cost);
  assert.equal(s.sensitivity[2].total_cost, 173200);
});

test("over-budget pessimistic", () => {
  const s = simulate({ ...DEMO_INPUT, budget: 100000 });
  assert.equal(s.scenarios[1].within_budget, false);
  assert.ok(s.scenarios[1].budget_use_pct > 100);
});

test("validation errors", () => {
  assert.throws(() => validate(null), ErroSimulador);
  assert.throws(() => simulate({ ...DEMO_INPUT, budget: 0 }), ErroSimulador);
  assert.throws(() => simulate({ ...DEMO_INPUT, weeks: 0 }), ErroSimulador);
  assert.throws(() => simulate({ ...DEMO_INPUT, weeklyCost: -1 }), ErroSimulador);
});

test("example file and report languages", () => {
  const raw = JSON.parse(readFileSync("exemplo/cenario.json", "utf-8"));
  assert.equal(simulate(raw).scenarios[1].total_cost, 173200);
  assert.ok(relatorioDemo(executarDemo(), "pt").includes("Simulador de Projetos Comerciais"));
  assert.ok(relatorioDemo(executarDemo(), "es").includes("Simulador de Proyectos Comerciales"));
});

test("chart deterministic", () => {
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("pessimistic"));
});
