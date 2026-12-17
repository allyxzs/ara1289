<p align="center"><img src="assets/demo.gif" alt="ARA 1289 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1289 logo" width="120"></p>

# ARA 1289 — Simulador de Proyectos Comerciales

**Arrastra los controles de plazo, equipo, coste semanal e ingresos y mira cómo reaccionan en vivo los resultados optimista, base y pesimista del proyecto — solo en tu máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1289/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1289 prueba escenarios y costes de proyectos comerciales: a partir de presupuesto, plazo, tamaño del equipo, coste semanal por persona, costes fijos e ingresos esperados, calcula coste total, margen y encaje en el presupuesto en los escenarios optimista / base / pesimista, una tabla de sensibilidad al plazo, los ingresos de equilibrio y las semanas máximas que aún caben en el presupuesto.

- Controles neón de escenario (plazo, equipo, coste semanal, presupuesto, ingresos) con recálculo en vivo
- Tarjetas optimista / base / pesimista, barras de sensibilidad, equilibrio y semanas máximas
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinística sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1289](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript on Node 22+ type stripping, zero dependencies)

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

## Ejemplo de entrada

Mira [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1289","porta":12890}` |
| GET | `/api/demo` | simulación demo determinística |
| POST | `/api/simulate` | simula un objeto de escenario |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Se ejecuta solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Esta es una calculadora local de escenarios a partir de supuestos que defines. Los escenarios son variaciones aritméticas, **no** previsiones, asesoramiento financiero ni garantía; los proyectos reales tienen riesgos que ningún control captura. Valida las decisiones importantes con un profesional de finanzas.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
