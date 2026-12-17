// pagina.ts — trilingual page for ARA 1289 (EN default, PT, ES).
export const I18N = {
 "en": {
  "title": "Commercial Projects Simulator",
  "subtitle": "Neon-pink scenario sliders for commercial projects: drag deadline, team, weekly cost and revenue, and watch optimistic, base and pessimistic costs, margins and budget fit react live. Private and offline.",
  "sliders": "Scenario sliders",
  "weeks": "Deadline (weeks)",
  "team": "Team size",
  "weekly": "Cost per person / week",
  "budget": "Budget",
  "revenue": "Expected revenue",
  "scenarios": "Three scenarios",
  "optimistic": "Optimistic",
  "base": "Base",
  "pessimistic": "Pessimistic",
  "total_cost": "Total cost",
  "margin": "Margin",
  "budget_use": "of budget",
  "within": "within budget",
  "over": "over budget",
  "sensitivity": "Sensitivity: total cost by deadline shift",
  "breakeven": "Break-even revenue (base)",
  "maxweeks": "Max weeks within budget",
  "tryhint": "Paste JSON like the example and run the same simulation through POST /api/simulate.",
  "analyze": "Simulate",
  "ok": "Simulation updated from the API.",
  "err": "Invalid JSON or values.",
  "limits": "Honest limits: a local what-if calculator over assumptions you set with the sliders. Scenarios are arithmetic variations, not forecasts or financial advice; real projects carry risks no slider captures.",
  "try": "Simulate via the local API"
 },
 "pt": {
  "title": "Simulador de Projetos Comerciais",
  "subtitle": "Sliders rosa-neon de cenários para projetos comerciais: arraste prazo, equipe, custo semanal e receita e veja custos otimista, base e pessimista, margens e encaixe no orçamento reagirem ao vivo. Privado e offline.",
  "sliders": "Sliders de cenário",
  "weeks": "Prazo (semanas)",
  "team": "Tamanho da equipe",
  "weekly": "Custo por pessoa / semana",
  "budget": "Orçamento",
  "revenue": "Receita esperada",
  "scenarios": "Três cenários",
  "optimistic": "Otimista",
  "base": "Base",
  "pessimistic": "Pessimista",
  "total_cost": "Custo total",
  "margin": "Margem",
  "budget_use": "do orçamento",
  "within": "dentro do orçamento",
  "over": "acima do orçamento",
  "sensitivity": "Sensibilidade: custo total por variação de prazo",
  "breakeven": "Receita de equilíbrio (base)",
  "maxweeks": "Semanas máximas no orçamento",
  "tryhint": "Cole JSON como o exemplo e rode a mesma simulação via POST /api/simulate.",
  "analyze": "Simular",
  "ok": "Simulação atualizada pela API.",
  "err": "JSON ou valores inválidos.",
  "limits": "Limites honestos: calculadora local de cenários a partir de premissas que você define nos sliders. Os cenários são variações aritméticas, não previsões nem aconselhamento financeiro; projetos reais têm riscos que nenhum slider captura.",
  "try": "Simule pela API local"
 },
 "es": {
  "title": "Simulador de Proyectos Comerciales",
  "subtitle": "Controles rosa neón de escenarios para proyectos comerciales: arrastra plazo, equipo, coste semanal e ingresos y mira cómo reaccionan en vivo los costes optimista, base y pesimista, los márgenes y el encaje en el presupuesto. Privado y sin conexión.",
  "sliders": "Controles de escenario",
  "weeks": "Plazo (semanas)",
  "team": "Tamaño del equipo",
  "weekly": "Coste por persona / semana",
  "budget": "Presupuesto",
  "revenue": "Ingresos esperados",
  "scenarios": "Tres escenarios",
  "optimistic": "Optimista",
  "base": "Base",
  "pessimistic": "Pesimista",
  "total_cost": "Coste total",
  "margin": "Margen",
  "budget_use": "del presupuesto",
  "within": "dentro del presupuesto",
  "over": "sobre el presupuesto",
  "sensitivity": "Sensibilidad: coste total por variación de plazo",
  "breakeven": "Ingresos de equilibrio (base)",
  "maxweeks": "Semanas máximas en el presupuesto",
  "tryhint": "Pega JSON como el ejemplo y ejecuta la misma simulación con POST /api/simulate.",
  "analyze": "Simular",
  "ok": "Simulación actualizada desde la API.",
  "err": "JSON o valores no válidos.",
  "limits": "Límites honestos: calculadora local de escenarios a partir de supuestos que defines con los controles. Los escenarios son variaciones aritméticas, no previsiones ni asesoramiento financiero; los proyectos reales tienen riesgos que ningún control captura.",
  "try": "Simula con la API local"
 }
} as const;

export function paginaHtml(): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1289 — Commercial Projects Simulator</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:radial-gradient(900px 520px at 10% -10%,#500f38,transparent),radial-gradient(820px 520px at 112% 112%,#2a0a3d,transparent),#170818;color:#fff0f7}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#fff0f7;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#f472b6,#e879f9);color:#10101e}
h1{font-size:clamp(30px,5vw,54px);margin:20px 0 4px;line-height:1.05}
.sub{color:#e3b7d2;max-width:760px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);margin-top:18px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin-top:18px}
.kpi{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:18px;backdrop-filter:blur(12px)}
.kpi small{display:block;color:#f472b6;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:12px}
.kpi b{font-size:clamp(26px,4vw,40px);display:block;margin-top:6px;overflow-wrap:anywhere}
.bar{height:12px;border-radius:99px;background:rgba(255,255,255,.15);overflow:hidden;margin-top:10px}
.bar i{display:block;height:100%;background:linear-gradient(90deg,#f472b6,#e879f9)}
textarea{width:100%;min-height:130px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.35);color:#fff0f7;padding:14px;font-family:ui-monospace,monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#f472b6,#e879f9);color:#10101e;cursor:pointer;margin-top:12px}
.note{color:#e3b7d2;font-size:14px;line-height:1.55;margin-top:16px}
.chip{display:inline-block;border-radius:999px;padding:4px 12px;font-size:12px;font-weight:800;background:rgba(255,255,255,.12)}
@media(max-width:640px){.wrap{padding:14px}.card{padding:16px}}

.slidergrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px}
.ctl{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.13);border-radius:20px;padding:18px}
.ctl label{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-weight:800}
.ctl output{color:#f9a8d4;font-size:22px}
input[type=range]{width:100%;accent-color:#ec4899;height:34px;cursor:pointer}
.scen{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.sc{border-radius:22px;padding:20px;background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.14)}
.sc.base{border-color:#f472b6;box-shadow:0 0 26px rgba(244,114,182,.4)}
.sc b{font-size:34px;display:block;margin:8px 0;overflow-wrap:anywhere}
.ok{color:#6ee7b7}.bad{color:#fca5a5}
.sens{display:flex;align-items:flex-end;gap:10px;height:170px;margin-top:16px}
.sens div{flex:1;text-align:center}
.sens i{display:block;border-radius:12px 12px 4px 4px;background:linear-gradient(180deg,#e879f9,#ec4899);margin:auto;width:78%}
.sens small{color:#e3b7d2}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1289</strong></div>
<nav class="pill"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>

<section class="card"><h2 data-i18n="sliders"></h2><div class="slidergrid">
<div class="ctl"><label><span data-i18n="weeks"></span><output id="o-weeks"></output></label>
<input type="range" id="s-weeks" min="2" max="52" step="1" value="14"></div>
<div class="ctl"><label><span data-i18n="team"></span><output id="o-team"></output></label>
<input type="range" id="s-team" min="1" max="30" step="1" value="6"></div>
<div class="ctl"><label><span data-i18n="weekly"></span><output id="o-weekly"></output></label>
<input type="range" id="s-weekly" min="400" max="5000" step="100" value="1800"></div>
<div class="ctl"><label><span data-i18n="budget"></span><output id="o-budget"></output></label>
<input type="range" id="s-budget" min="20000" max="500000" step="5000" value="180000"></div>
<div class="ctl"><label><span data-i18n="revenue"></span><output id="o-revenue"></output></label>
<input type="range" id="s-revenue" min="20000" max="800000" step="5000" value="260000"></div>
</div></section>
<section class="card"><h2 data-i18n="scenarios"></h2><div class="scen" id="scen"></div>
<div class="kpis"><div class="kpi"><small data-i18n="breakeven"></small><b id="k-be">–</b></div>
<div class="kpi"><small data-i18n="maxweeks"></small><b id="k-mw">–</b></div></div></section>
<section class="card"><h2 data-i18n="sensitivity"></h2><div class="sens" id="sens"></div></section>
<section class="card"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="analyze"></button><p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p></div>
<script>
const I18N=${JSON.stringify(I18N)};
const LANGKEY="ara1289-lang";
let lang=localStorage.getItem("ara1289-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;

function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem(LANGKEY,lang);apply();});
function money(v){return v.toLocaleString(lang==="en"?"en-US":lang==="pt"?"pt-BR":"es-ES",{maximumFractionDigits:0});}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}

const FIXED=22000;
function inputs(){return {name:"Slider scenario",budget:+document.getElementById("s-budget").value,
 weeks:+document.getElementById("s-weeks").value,team:+document.getElementById("s-team").value,
 weeklyCost:+document.getElementById("s-weekly").value,fixedCosts:FIXED,
 expectedRevenue:+document.getElementById("s-revenue").value};}
function simulateLocal(p){const defs=[["optimistic",0.85,0.92,1.08],["base",1,1,1],["pessimistic",1.3,1.12,0.88]];
 const scenarios=defs.map(d=>{const wk=Math.round(p.weeks*d[1]*10)/10;
  const total=Math.round((p.team*wk*p.weeklyCost*d[2]+p.fixedCosts)*100)/100;
  const rev=Math.round(p.expectedRevenue*d[3]*100)/100;
  return {key:d[0],weeks:wk,total_cost:total,revenue:rev,margin:Math.round((rev-total)*100)/100,
   budget_use_pct:Math.round(total/p.budget*1000)/10,within_budget:total<=p.budget};});
 const base=scenarios[1];
 const sensitivity=[-4,-2,0,2,4,8].map(dw=>{const wk=Math.max(1,p.weeks+dw);
  return {delta_weeks:dw,weeks:wk,total_cost:Math.round((p.team*wk*p.weeklyCost+p.fixedCosts)*100)/100};});
 return {scenarios:scenarios,sensitivity:sensitivity,break_even_revenue:base.total_cost,
  max_weeks_within_budget:Math.max(0,Math.floor((p.budget-p.fixedCosts)/(p.team*p.weeklyCost)))};}
function render(){const t=I18N[lang],p=inputs();data=simulateLocal(p);
 document.getElementById("o-weeks").textContent=p.weeks;
 document.getElementById("o-team").textContent=p.team;
 document.getElementById("o-weekly").textContent=money(p.weeklyCost);
 document.getElementById("o-budget").textContent=money(p.budget);
 document.getElementById("o-revenue").textContent=money(p.expectedRevenue);
 document.getElementById("scen").innerHTML=data.scenarios.map(s=>
  '<div class="sc '+s.key+'"><span class="chip">'+t[s.key]+' · '+s.weeks+' '+t.weeks+'</span>'+
  '<b>'+money(s.total_cost)+'</b><div>'+t.total_cost+'</div>'+
  '<p class="note">'+t.margin+' '+money(s.margin)+' · '+s.budget_use_pct.toFixed(1)+'% '+t.budget_use+
  ' · <span class="'+(s.within_budget?"ok":"bad")+'">'+(s.within_budget?t.within:t.over)+'</span></p>'+
  '<div class="bar"><i style="width:'+Math.min(100,s.budget_use_pct)+'%"></i></div></div>').join("");
 document.getElementById("k-be").textContent=money(data.break_even_revenue);
 document.getElementById("k-mw").textContent=data.max_weeks_within_budget;
 const max=Math.max.apply(null,data.sensitivity.map(s=>s.total_cost));
 document.getElementById("sens").innerHTML=data.sensitivity.map(s=>
  '<div><small>'+money(s.total_cost)+'</small><i style="height:'+Math.max(12,s.total_cost/max*120)+'px"></i>'+
  '<small>'+(s.delta_weeks>0?"+":"")+s.delta_weeks+'</small></div>').join("");}
["s-weeks","s-team","s-weekly","s-budget","s-revenue"].forEach(id=>
 document.getElementById(id).addEventListener("input",render));
document.getElementById("run").onclick=async()=>{try{const r=await fetch("/api/simulate",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
 if(!r.ok)throw 0;const d=await r.json();
 document.getElementById("s-weeks").value=d.input.weeks;document.getElementById("s-team").value=d.input.team;
 document.getElementById("s-weekly").value=d.input.weeklyCost;document.getElementById("s-budget").value=d.input.budget;
 document.getElementById("s-revenue").value=d.input.expectedRevenue;render();
 document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
document.getElementById("input").value=JSON.stringify({name:"Nova Checkout Relaunch",budget:180000,weeks:14,team:6,weeklyCost:1800,fixedCosts:22000,expectedRevenue:260000},null,2);
apply();
</script></body></html>`;
}
