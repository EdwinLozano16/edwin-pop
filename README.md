# Edwin Pop

Catálogo académico de figuras Funko Pop. Proyecto integrador de Desarrollo Web de Edwin Noé Lozano Tovar.

**Web:** https://edwin-pop.vercel.app/

**Repositorio:** https://github.com/EdwinLozano16/edwin-pop

## Funcionalidades

- Búsqueda por personaje o colección sin distinguir tildes y mayúsculas.
- Filtros combinados por colección y disponibilidad, y orden por precio.
- Diálogo de detalles con imagen, descripción y precio.
- Formulario con validación local de nombre, correo, mensaje y confirmación.
- Recomendaciones mediante un clasificador Naive Bayes entrenado con 24 frases etiquetadas.
- Diseño adaptable a escritorio, tablet y móvil.

Los precios y existencias son ejemplos. El formulario no envía mensajes ni registra pedidos. La IA funciona en el navegador, no utiliza una API externa ni claves y puede equivocarse con palabras nuevas, negaciones o gustos mezclados. Las pruebas son funcionales, no una medición estadística de precisión.

## Ejecutar

Requiere Node.js 22 o posterior compatible con Vite.

```bash
npm ci
npm run dev
```

Para comprobar y construir:

```bash
npm test
npm run build
```

Vite genera `dist/`. Vercel aloja esa construcción con HTTPS. `vercel.json` declara el framework Vite y los comandos de instalación y construcción. No se requieren variables de entorno para la IA local.

## Estructura

- `src/main.jsx`: componentes App, Producto, Recomendador, Contacto y Detalle.
- `src/data.js`: datos del catálogo y ejemplos etiquetados de entrenamiento.
- `src/ai.js`: normalización, entrenamiento y clasificación Naive Bayes.
- `src/styles.css`: diseño con Grid, Flexbox y media queries.
- `tests/ai.test.js`: pruebas del clasificador.
- `public/imagenes/`: imágenes del material original.
- `version-original/`: versión original aportada por el estudiante.
- `historial/Edwin_Pop_Historial.bundle`: historial local anterior a la importación a GitHub.

## Historial

Los commits visibles en GitHub registran la importación del material y la configuración de publicación. El archivo bundle conserva los commits originales de la ampliación local, con sus identificadores y fechas reales. No se presenta la importación como si fuera un historial de todo el ciclo.

Para recuperar el historial anterior en una carpeta nueva:

```bash
git clone historial/Edwin_Pop_Historial.bundle edwin-pop-historial
```

## Demostración

1. Buscar Pikachu: aparece una figura.
2. Marcar Solo disponibles: aparecen tres figuras.
3. Combinar ese filtro con DC Comics: aparece el estado vacío.
4. Restablecer y ordenar por menor precio: Pikachu aparece primero.
5. Escribir «Me gustan las naves y los Jedi del espacio»: se sugiere Star Wars.
6. Probar «cocina jardin zapatos»: el modelo pide más información.
7. Probar el formulario vacío y después con datos ficticios válidos.

## Evidencias pendientes de la entrega académica

Capturar en Chrome el certificado original con dominio, emisor y vigencia. Adjuntar una captura desde un celular físico. La evidencia anterior de responsive corresponde a viewports simulados.

## Imágenes

Imágenes conservadas del proyecto original. Sus referencias están en `version-original/imagenes/Fuentes.txt`. Funko y las franquicias conservan sus marcas. Uso académico de demostración.
