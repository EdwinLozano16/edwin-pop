const productos = [
  { nombre: "Spider-Man", coleccion: "Marvel", precio: 18, disponible: true, imagen: "spiderman" },
  { nombre: "Batman", coleccion: "DC Comics", precio: 20, disponible: false, imagen: "batman" },
  { nombre: "Pikachu", coleccion: "Pokémon", precio: 17, disponible: true, imagen: "pikachu" },
  { nombre: "Darth Vader", coleccion: "Star Wars", precio: 22, disponible: true, imagen: "vader" }
];

const contenedor = document.querySelector("#productos");
const filtro = document.querySelector("#filtro");
const resultado = document.querySelector("#resultado");

function crearProducto(producto) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("producto");

  const imagen = document.createElement("div");
  imagen.classList.add("figura", producto.imagen);
  imagen.setAttribute("role", "img");
  imagen.setAttribute("aria-label", "Figura Pop! de " + producto.nombre);

  const datos = document.createElement("div");
  datos.classList.add("datos");
  const coleccion = document.createElement("p");
  coleccion.classList.add("coleccion");
  coleccion.textContent = producto.coleccion;

  const nombre = document.createElement("h3");
  nombre.textContent = producto.nombre;

  const precio = document.createElement("p");
  precio.classList.add("precio");
  precio.textContent = "$" + producto.precio.toFixed(2);

  const estado = document.createElement("p");
  estado.classList.add("estado");
  if (producto.disponible) {
    estado.textContent = "Disponible";
  } else {
    estado.textContent = "Agotado";
    estado.classList.add("agotado");
  }

  datos.appendChild(coleccion);
  datos.appendChild(nombre);
  datos.appendChild(precio);
  datos.appendChild(estado);
  tarjeta.appendChild(imagen);
  tarjeta.appendChild(datos);
  return tarjeta;
}

function mostrarProductos(lista) {
  contenedor.textContent = "";
  let cantidad = 0;

  lista.forEach(function (producto) {
    if (filtro.value === "todas" || producto.disponible) {
      contenedor.appendChild(crearProducto(producto));
      cantidad++;
    }
  });

  if (cantidad === 0) {
    resultado.textContent = "No hay figuras para mostrar.";
  } else {
    resultado.textContent = cantidad + (cantidad === 1 ? " figura" : " figuras");
  }
}

filtro.addEventListener("change", function () {
  mostrarProductos(productos);
});
mostrarProductos(productos);

