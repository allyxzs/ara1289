// main.ts — CLI of ARA 1289 Commercial Projects Simulator.
//   bin/ara1289 demo [--json] [--lang en|pt|es]
//   bin/ara1289 simulate exemplo/cenario.json [--json]
//   bin/ara1289 grafico [file.svg]
//   bin/ara1289 serve [--porta 12890]
//   bin/ara1289 --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { simulate, ErroSimulador } from "./simulador.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const lang = opcao(rest, "--lang") ?? "en";
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log("ara1289 " + VERSAO);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log("ARA 1289 Commercial Projects Simulator " + VERSAO +
        "\nUsage: demo | simulate <cenario.json> | grafico [out.svg] | serve | --version [--lang en|pt|es] [--json]");
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, lang).trimEnd());
    } else if (cmd === "simulate" || cmd === "simular") {
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new ErroSimulador("usage: ara1289 simulate <cenario.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroSimulador("could not read JSON from " + file + ": " + (e as Error).message); }
      const sim = simulate(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(sim, null, 2)
        : relatorioDemo(sim, lang).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log("wrote " + file); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroSimulador("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error("unknown command: " + cmd);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error("error: " + (e instanceof Error ? e.message : String(e)));
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
