import test from "node:test";
import assert from "node:assert/strict";
import { recomendar, tokenizar } from "../src/ai.js";
test("recomienda las cuatro colecciones con frases no idénticas al entrenamiento", () => {
  for (const [texto, esperado] of [
    ["Soy fan de Peter Parker y los Vengadores", "Marvel"],
    ["Prefiero Gotham y el Joker", "DC Comics"],
    ["Disfruto atrapando criaturas con pokebolas", "Pokémon"],
    ["Colecciono naves y sables laser jedi", "Star Wars"],
  ])
    assert.equal(recomendar(texto).coleccion, esperado);
});
test("no inventa recomendaciones con texto desconocido", () => {
  assert.equal(recomendar("cocina jardin zapatos").estado, "sin-coincidencias");
  assert.equal(recomendar("").estado, "sin-coincidencias");
});
test("normaliza tildes y mayúsculas", () =>
  assert.deepEqual(tokenizar("POKÉMON"), ["pokemon"]));
