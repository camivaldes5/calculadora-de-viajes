// Array de paquetes de viaje
const paquetes = [
  { id: 1, destino: "Barcelona", dias: 7, precio: 1200 },
  { id: 2, destino: "París", dias: 5, precio: 1000 },
  { id: 3, destino: "Roma", dias: 6, precio: 1100 },
  { id: 4, destino: "Nueva York", dias: 8, precio: 1500 },
];

// Carrito: lo traemos del localStorage si existe, o vacío si no
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Función para mostrar los paquetes en el HTML
function mostrarPaquetes() {
  const contenedor = document.getElementById("paquetes-container");
  contenedor.innerHTML = "";

  paquetes.forEach((paquete) => {
    const card = document.createElement("div");
    card.classList.add("paquete-card");
    card.innerHTML = `
      <h3>${paquete.destino}</h3>
      <p>${paquete.dias} días</p>
      <p>Precio: $${paquete.precio}</p>
      <button id="btn${paquete.id}">Agregar al viaje</button>
    `;
    contenedor.appendChild(card);

    const boton = document.getElementById(`btn${paquete.id}`);
    boton.addEventListener("click", () => agregarAlCarrito(paquete));
  });
}

// Función para agregar un paquete al carrito
function agregarAlCarrito(paquete) {
  carrito.push(paquete);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

// Función para mostrar el carrito
function mostrarCarrito() {
  const contenedor = document.getElementById("carrito-container");
  contenedor.innerHTML = "";

  carrito.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("item-carrito");
    div.innerHTML = `
      <p>${item.destino} - ${item.dias} días - $${item.precio}</p>
    `;
    contenedor.appendChild(div);
  });

  calcularTotal();
}

// Función para calcular el total del viaje
function calcularTotal() {
  const total = carrito.reduce((acc, item) => acc + item.precio, 0);
  document.getElementById("total").innerText = `Total: $${total}`;
}

// Inicialización
mostrarPaquetes();
mostrarCarrito();
