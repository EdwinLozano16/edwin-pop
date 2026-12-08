import { ejemplos } from "./data.js";
const vacias = new Set(
  "me mi mis un una unos unas el la los las de del en y o que para por con a es son quiero gustan gusta tengo busco".split(
    " ",
  ),
);
export function tokenizar(texto) {
  return (
    texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .match(/[a-z0-9]+/g)
      ?.filter((x) => x.length > 1 && !vacias.has(x)) || []
  );
}
// Naive Bayes multinomial: aprende frecuencias de palabras a partir de ejemplos etiquetados.
export function entrenar(datos) {
  const vocabulario = new Set();
  const clases = {};
  let totalDocumentos = 0;
  for (const [etiqueta, textos] of Object.entries(datos)) {
    const frecuencias = {};
    let total = 0;
    for (const texto of textos)
      for (const palabra of tokenizar(texto)) {
        vocabulario.add(palabra);
        frecuencias[palabra] = (frecuencias[palabra] || 0) + 1;
        total++;
      }
    clases[etiqueta] = { frecuencias, total, documentos: textos.length };
    totalDocumentos += textos.length;
  }
  return { clases, vocabulario, totalDocumentos };
}
const modelo = entrenar(ejemplos);
export function recomendar(texto) {
  const palabras = tokenizar(texto).filter((x) => modelo.vocabulario.has(x));
  if (!palabras.length)
    return {
      estado: "sin-coincidencias",
      mensaje:
        "Todavía no reconozco esos gustos. Prueba con superhéroes, anime, videojuegos o aventuras espaciales.",
    };
  const resultados = Object.entries(modelo.clases)
    .map(([coleccion, c]) => ({
      coleccion,
      puntaje:
        Math.log(c.documentos / modelo.totalDocumentos) +
        palabras.reduce(
          (s, p) =>
            s +
            Math.log(
              ((c.frecuencias[p] || 0) + 1) /
                (c.total + modelo.vocabulario.size),
            ),
          0,
        ),
    }))
    .sort((a, b) => b.puntaje - a.puntaje);
  if (resultados[0].puntaje - resultados[1].puntaje < 0.25)
    return {
      estado: "ambiguo",
      mensaje:
        "Tus gustos combinan varias colecciones. Cuéntame un personaje, una película o un juego que te guste.",
    };
  return {
    estado: "ok",
    coleccion: resultados[0].coleccion,
    palabras: [...new Set(palabras)],
    alternativa: resultados[1].coleccion,
  };
}
