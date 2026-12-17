import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { DEMO_INPUT } from "../src/simulador.ts";

test("health, demo and simulate endpoints", async () => {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  const base = "http://127.0.0.1:" + addr.port;
  try {
    const health = await (await fetch(base + "/api/health")).json() as Record<string, unknown>;
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara1289");
    assert.equal(health.porta, 12890);
    const demo = await (await fetch(base + "/api/demo")).json() as { scenarios: unknown[] };
    assert.equal(demo.scenarios.length, 3);
    const sim = await (await fetch(base + "/api/simulate", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify(DEMO_INPUT),
    })).json() as { break_even_revenue: number };
    assert.equal(sim.break_even_revenue, 173200);
    const bad = await fetch(base + "/api/simulate", { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes("ara1289-lang"));
  } finally {
    server.close();
  }
});
