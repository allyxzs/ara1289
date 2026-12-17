import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, paginaHtml } from "../src/pagina.ts";

test("three dictionaries with identical keys", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  assert.ok(en.length >= 20);
  for (const lang of ["en", "pt", "es"] as const)
    for (const k of en)
      assert.ok((I18N[lang] as Record<string, string>)[k].length > 0, lang + "." + k);
});

test("page has selector, localStorage and EN default", () => {
  const html = paginaHtml();
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
      "localStorage", "ara1289-lang", '||"en"', 'type="range"'])
    assert.ok(html.includes(needle), "missing " + needle);
});

test("readmes trilingual and linked", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(f, "utf-8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif", "127.0.0.1:12890"])
      assert.ok(txt.includes(link), f + " missing " + link);
  }
});
