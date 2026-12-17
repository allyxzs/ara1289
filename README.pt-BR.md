<p align="center"><img src="assets/demo.gif" alt="ARA 1289 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1289 logo" width="120"></p>

# ARA 1289 — Simulador de Projetos Comerciais

**Arraste os sliders de prazo, equipe, custo semanal e receita e veja os resultados otimista, base e pessimista do projeto reagirem ao vivo — só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1289/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1289 testa cenários e custos de projetos comerciais: a partir de orçamento, prazo, tamanho da equipe, custo semanal por pessoa, custos fixos e receita esperada, calcula custo total, margem e encaixe no orçamento nos cenários otimista / base / pessimista, uma tabela de sensibilidade ao prazo, a receita de equilíbrio e as semanas máximas que ainda cabem no orçamento.

- Sliders neon de cenário (prazo, equipe, custo semanal, orçamento, receita) com recálculo ao vivo
- Cartões otimista / base / pessimista, barras de sensibilidade, equilíbrio e semanas máximas
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1289](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript on Node 22+ type stripping, zero dependencies)

```bash
./bin/ara1289 demo
./bin/ara1289 simulate exemplo/cenario.json
./bin/ara1289 grafico > assets/grafico.svg
./bin/ara1289 serve   # http://127.0.0.1:12890
make check
```

## Demo determinística

```text
ARA 1289 — Commercial Projects Simulator (demo, 2026-12-17) · Nova Checkout Relaunch
- optimistic   weeks 11.9 total cost 140238 margin 140562 (50.1%) budget-use 77.9% within
- base         weeks 14.0 total cost 173200 margin 86800 (33.4%) budget-use 96.2% within
- pessimistic  weeks 18.2 total cost 242147 margin -13347 (-5.8%) budget-use 134.5% OVER
break-even revenue 173200 · max weeks within budget 14 · sensitivity -4w:130000 -2w:151600 +0w:173200 +2w:194800 +4w:216400 +8w:259600
```

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1289","porta":12890}` |
| GET | `/api/demo` | simulação demo determinística |
| POST | `/api/simulate` | simula um objeto de cenário |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Esta é uma calculadora local de cenários a partir de premissas que você define. Os cenários são variações aritméticas, **não** previsões, aconselhamento financeiro nem garantia; projetos reais têm riscos que nenhum slider captura. Valide decisões importantes com um profissional de finanças.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
