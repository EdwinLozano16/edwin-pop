import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { productos } from "./data.js";
import { recomendar } from "./ai.js";
import "./styles.css";
const dinero = (n) =>
  new Intl.NumberFormat("es-SV", { style: "currency", currency: "USD" }).format(
    n,
  );
function Producto({ producto, onDetalle }) {
  return (
    <article className="producto">
      <button
        className="foto"
        style={{ background: producto.color }}
        onClick={() => onDetalle(producto)}
        aria-label={"Ver detalles de " + producto.nombre}
      >
        <img
          src={"/imagenes/" + producto.id + ".png"}
          alt={"Figura Funko Pop de " + producto.nombre}
        />
        <span className={"estado " + (!producto.disponible ? "agotado" : "")}>
          {producto.disponible ? "Disponible" : "Agotado"}
        </span>
      </button>
      <div className="datos">
        <p className="coleccion">{producto.coleccion}</p>
        <h3>{producto.nombre}</h3>
        <div className="precio-linea">
          <strong>{dinero(producto.precio)}</strong>
          <button className="texto" onClick={() => onDetalle(producto)}>
            Ver figura
          </button>
        </div>
      </div>
    </article>
  );
}
function Recomendador({ onDetalle }) {
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");
  function enviar(e) {
    e.preventDefault();
    if (texto.trim().length < 4) {
      setError("Escribe al menos cuatro caracteres sobre tus gustos.");
      return;
    }
    setError("");
    setResultado(recomendar(texto));
  }
  return (
    <section className="recomendador" id="recomendador">
      <div>
        <p className="eyebrow">ENCUENTRA TU MATCH</p>
        <h2>
          Tu próxima figura
          <br />
          empieza con tus gustos.
        </h2>
        <p>
          Cuéntanos qué películas, personajes o juegos disfrutas. Nuestro
          recomendador te ayudará a elegir una colección.
        </p>
        <p className="mini">
          Clasificación con IA local. Tu texto se procesa en este navegador.
        </p>
      </div>
      <div className="ai-panel">
        <form onSubmit={enviar}>
          <label htmlFor="gustos">¿Qué te gusta?</label>
          <textarea
            id="gustos"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            maxLength={400}
            placeholder="Me gustan las naves espaciales y los Jedi…"
            rows={3}
            aria-describedby="ayuda-ai"
          />
          <p id="ayuda-ai" className="mini">
            Prueba con Marvel, DC, Pokémon o Star Wars.
          </p>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <button className="boton" type="submit">
            Encontrar mi figura
          </button>
        </form>
        <div aria-live="polite">
          {resultado &&
            (resultado.estado === "ok" ? (
              <div className="ai-respuesta">
                <span className="eyebrow">TU COLECCIÓN SUGERIDA</span>
                <h3>{resultado.coleccion}</h3>
                <p>Reconocí estas palabras: {resultado.palabras.join(", ")}.</p>
                <button
                  className="texto"
                  onClick={() =>
                    onDetalle(
                      productos.find(
                        (p) => p.coleccion === resultado.coleccion,
                      ),
                    )
                  }
                >
                  Conocer la figura recomendada
                </button>
              </div>
            ) : (
              <p className="ai-respuesta">{resultado.mensaje}</p>
            ))}
        </div>
        <details>
          <summary>¿Cómo funciona la IA?</summary>
          <p>
            Un modelo Naive Bayes aprende frecuencias de palabras a partir de 24
            frases de ejemplo. Compara tu texto con cuatro colecciones. No es un
            chatbot generativo; puede equivocarse y no entiende cualquier tema.
            La disponibilidad se consulta por separado.
          </p>
        </details>
      </div>
    </section>
  );
}
function Contacto() {
  const [errores, setErrores] = useState({});
  const [confirmado, setConfirmado] = useState(false);
  function enviar(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const errs = {};
    if (d.nombre.trim().length < 2)
      errs.nombre = "Escribe tu nombre (mínimo dos caracteres).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo))
      errs.correo = "Escribe un correo válido.";
    if (d.mensaje.trim().length < 10)
      errs.mensaje = "Escribe un mensaje de al menos diez caracteres.";
    if (!d.consentimiento)
      errs.consentimiento = "Acepta la comprobación local para continuar.";
    setErrores(errs);
    setConfirmado(!Object.keys(errs).length);
  }
  return (
    <section id="contacto" className="contacto">
      <div>
        <p className="eyebrow">HABLEMOS DE TU COLECCIÓN</p>
        <h2>
          Un espacio para
          <br />
          cada fan.
        </h2>
        <p>
          ¿Tienes una figura en mente? Completa el formulario de demostración.
        </p>
        <p className="mini">
          Proyecto académico. Este formulario valida los datos de forma local;
          no envía correos ni registra pedidos.
        </p>
      </div>
      <form noValidate onSubmit={enviar} onChange={() => setConfirmado(false)}>
        <div className="dos">
          <div>
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              name="nombre"
              maxLength={80}
              autoComplete="name"
              aria-invalid={!!errores.nombre}
            />
            {errores.nombre && <p className="error">{errores.nombre}</p>}
          </div>
          <div>
            <label htmlFor="correo">Correo electrónico</label>
            <input
              id="correo"
              name="correo"
              type="email"
              maxLength={120}
              autoComplete="email"
              aria-invalid={!!errores.correo}
            />
            {errores.correo && <p className="error">{errores.correo}</p>}
          </div>
        </div>
        <label htmlFor="mensaje">Tu mensaje</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={3}
          maxLength={800}
          aria-invalid={!!errores.mensaje}
        />
        {errores.mensaje && <p className="error">{errores.mensaje}</p>}
        <label className="check">
          <input type="checkbox" name="consentimiento" /> Entiendo que es una
          demostración local.
        </label>
        {errores.consentimiento && (
          <p className="error">{errores.consentimiento}</p>
        )}
        <button className="boton" type="submit">
          Validar mi consulta
        </button>
        <div role="status">
          {confirmado && (
            <p className="exito">
              Datos correctos. Demostración completada; tu consulta no se ha
              enviado.
            </p>
          )}
          {Object.keys(errores).length > 0 && (
            <p className="error">Revisa los campos indicados.</p>
          )}
        </div>
      </form>
    </section>
  );
}
function App() {
  const [busqueda, setBusqueda] = useState("");
  const [coleccion, setColeccion] = useState("Todas");
  const [disponibles, setDisponibles] = useState(false);
  const [orden, setOrden] = useState("original");
  const [detalle, setDetalle] = useState(null);
  const normalizar = (t) =>
    t
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  let lista = productos.filter(
    (p) =>
      (coleccion === "Todas" || p.coleccion === coleccion) &&
      (!disponibles || p.disponible) &&
      normalizar(p.nombre + " " + p.coleccion).includes(normalizar(busqueda)),
  );
  if (orden !== "original")
    lista.sort((a, b) =>
      orden === "menor" ? a.precio - b.precio : b.precio - a.precio,
    );
  return (
    <>
      <a className="saltar" href="#catalogo">
        Saltar al catálogo
      </a>
      <header>
        <nav className="marco barra" aria-label="Navegación principal">
          <a className="marca" href="#inicio">
            edwin<span>pop.</span>
          </a>
          <div>
            <a href="#catalogo">Catálogo</a>
            <a href="#recomendador">Tu match</a>
            <a href="#contacto">Contacto</a>
          </div>
          <span className="nav-tag">HECHO PARA FANS</span>
        </nav>
      </header>
      <main className="marco">
        <section className="portada" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">PEQUEÑAS FIGURAS. GRANDES HISTORIAS.</p>
            <h1>
              Tu universo.
              <br />
              En versión <span>Pop.</span>
            </h1>
            <p>
              Personajes que te acompañan fuera de la pantalla. Encuentra el
              próximo protagonista de tu colección.
            </p>
            <div className="acciones">
              <a className="boton" href="#catalogo">
                Explorar figuras
              </a>
              <a className="secundario" href="#recomendador">
                Ayúdame a elegir
              </a>
            </div>
            <p className="hero-pie">MARVEL / DC / POKÉMON / STAR WARS</p>
          </div>
          <div className="hero-arte">
            <div className="orbita"></div>
            <span className="hero-pop">POP!</span>
            <img
              src="/imagenes/spiderman.png"
              alt="Figura de Spider-Man, protagonista del catálogo"
            />
            <div className="hero-etiqueta">
              <span>EL HÉROE DEL VECINDARIO</span>
              <strong>Spider-Man</strong>
              <span>Marvel Collection</span>
            </div>
          </div>
        </section>
        <section id="catalogo" className="catalogo">
          <div className="cabecera">
            <div>
              <p className="eyebrow">ELIGE TU UNIVERSO</p>
              <h2>Figuras con personalidad.</h2>
            </div>
            <p className="mini">Cuatro personajes. Un lugar en tu colección.</p>
          </div>
          <div className="herramientas">
            <div className="buscar">
              <label className="sr" htmlFor="busqueda">
                Buscar personaje o colección
              </label>
              <input
                id="busqueda"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar personaje o colección…"
                type="search"
              />
            </div>
            <label className="orden">
              Ordenar
              <select value={orden} onChange={(e) => setOrden(e.target.value)}>
                <option value="original">Destacados</option>
                <option value="menor">Menor precio</option>
                <option value="mayor">Mayor precio</option>
              </select>
            </label>
          </div>
          <div className="filtros">
            <div className="tabs" aria-label="Filtrar por colección">
              {["Todas", "Marvel", "DC Comics", "Pokémon", "Star Wars"].map(
                (c) => (
                  <button
                    key={c}
                    aria-pressed={coleccion === c}
                    onClick={() => setColeccion(c)}
                  >
                    {c}
                  </button>
                ),
              )}
            </div>
            <label className="check">
              <input
                type="checkbox"
                checked={disponibles}
                onChange={(e) => setDisponibles(e.target.checked)}
              />{" "}
              Solo disponibles
            </label>
          </div>
          <p className="contador" role="status">
            {lista.length} {lista.length === 1 ? "figura" : "figuras"}
          </p>
          <div className="cuadricula">
            {lista.map((p) => (
              <Producto key={p.id} producto={p} onDetalle={setDetalle} />
            ))}
          </div>
          {!lista.length && (
            <div className="vacio">
              <h3>No encontramos esa figura.</h3>
              <p>Prueba con otro nombre o cambia los filtros.</p>
              <button
                className="boton"
                onClick={() => {
                  setBusqueda("");
                  setColeccion("Todas");
                  setDisponibles(false);
                }}
              >
                Restablecer filtros
              </button>
            </div>
          )}
        </section>
        <Recomendador onDetalle={setDetalle} />
        <Contacto />
      </main>
      <footer className="marco">
        <a className="marca" href="#inicio">
          edwin<span>pop.</span>
        </a>
        <p>
          Proyecto académico de Edwin Noé Lozano Tovar.
          <br />
          Catálogo de muestra. Precios y existencias de ejemplo. Imágenes de
          Funko.
        </p>
        <a href="#inicio">Volver al inicio</a>
      </footer>
      {detalle && (
        <Detalle producto={detalle} cerrar={() => setDetalle(null)} />
      )}
    </>
  );
}
function Detalle({ producto: p, cerrar }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const previo = document.activeElement;
    ref.current.showModal();
    return () => previo?.focus();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={cerrar}
      onClick={(e) => {
        if (e.target === ref.current) cerrar();
      }}
    >
      <button className="cerrar" onClick={cerrar} aria-label="Cerrar detalles">
        ×
      </button>
      <img src={"/imagenes/" + p.id + ".png"} alt={"Figura de " + p.nombre} />
      <p className="coleccion">{p.coleccion}</p>
      <h2>{p.nombre}</h2>
      <p>{p.descripcion}</p>
      <strong>{dinero(p.precio)}</strong>
      <p className={"estado " + (!p.disponible ? "agotado" : "")}>
        {p.disponible ? "Disponible" : "Agotado"}
      </p>
      <p className="mini">
        Figura de muestra. No se realizan compras desde este sitio.
      </p>
    </dialog>
  );
}
createRoot(document.getElementById("root")).render(<App />);
