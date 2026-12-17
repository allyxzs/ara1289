// grafico.ts — scenario total-cost bars, deterministic byte-for-byte.
import { executarDemo } from "./demo.ts";

export function gerarGrafico(): string {
  const s = executarDemo();
  const colors: Record<string, string> = {
    optimistic: "#34d399", base: "#f472b6", pessimistic: "#f87171",
  };
  const max = Math.max(...s.scenarios.map((x) => x.total_cost), s.input.budget);
  let out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 420" role="img" aria-label="Scenario total cost">\n';
  out += '<rect width="880" height="420" fill="#1d0a1e"/><text x="40" y="46" font-family="monospace" font-size="24" font-weight="700" fill="#fff0f7">ARA 1289 — Scenario total cost vs budget</text>\n';
  s.scenarios.forEach((sc, i) => {
    const y = 86 + i * 72;
    const w = sc.total_cost / max * 500;
    out += '<text x="40" y="' + (y + 24) + '" font-family="monospace" font-size="16" fill="#f9a8d4">' + sc.key + "</text>";
    out += '<rect x="200" y="' + y + '" width="' + w.toFixed(1) + '" height="36" rx="10" fill="' + colors[sc.key] + '"/>';
    out += '<text x="' + (212 + w).toFixed(1) + '" y="' + (y + 24) + '" font-family="monospace" font-size="16" font-weight="700" fill="#ffffff">' +
      sc.total_cost.toFixed(0) + " (" + sc.budget_use_pct.toFixed(1) + "%)</text>\n";
  });
  const bx = 200 + s.input.budget / max * 500;
  out += '<line x1="' + bx.toFixed(1) + '" y1="70" x2="' + bx.toFixed(1) + '" y2="320" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 6"/>';
  out += '<text x="' + (bx - 30).toFixed(1) + '" y="348" font-family="monospace" font-size="15" fill="#ffffff">budget ' +
    s.input.budget.toFixed(0) + "</text>\n</svg>\n";
  return out;
}
