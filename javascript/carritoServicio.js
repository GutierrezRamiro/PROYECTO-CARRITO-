function agregarAlCarrito(producto) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const index = carrito.findIndex(p => p.id === producto.id);
  if (index >= 0) {
    carrito[index].cantidad += 1;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }
  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarNumeroCarrito();
  mostrarCarrito();
  actualizarTotales();
}

function restarDelCarrito(producto) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const index = carrito.findIndex(p => p.id === producto.id);
  if (index >= 0) {
    carrito[index].cantidad -= 1;
    if (carrito[index].cantidad <= 0) {
      carrito.splice(index, 1);
    }
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }
  actualizarNumeroCarrito();
  mostrarCarrito();
  actualizarTotales();
}

function mostrarCarrito() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const contenedor = document.getElementById("lista-carrito");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  if (carrito.length === 0) return;

  const lista = document.createElement("ol");

  carrito.forEach(producto => {
    const item = document.createElement("li");
    item.classList.add("item-carrito");
    item.innerHTML = `
      <img src="${producto.img}" alt="${producto.nombre}" width="120">
      <h4>${producto.nombre}</h4>
      <p>Precio: $${producto.precio}</p>
      <div class="cantidad-control">
        <button class="btn-menos">–</button>
        <span>${producto.cantidad}</span>
        <button class="btn-mas">+</button>
      </div>
    `;

    item.querySelector(".btn-mas").addEventListener("click", () => {
      agregarAlCarrito(producto);
    });

    item.querySelector(".btn-menos").addEventListener("click", () => {
      restarDelCarrito(producto);
    });

    lista.appendChild(item);
  });

  contenedor.appendChild(lista);
}

function actualizarNumeroCarrito() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const cuenta = carrito.reduce((acc, p) => acc + p.cantidad, 0);
  const spanCuenta = document.getElementById("cuenta-carrito");
  if (spanCuenta) spanCuenta.textContent = cuenta;
}

function actualizarTotales() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const cantidad = carrito.reduce((acc, p) => acc + p.cantidad, 0);
  const precio = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  const cantidadSpan = document.getElementById("cantidad");
  const precioSpan = document.getElementById("precio");

  if (cantidadSpan) cantidadSpan.textContent = cantidad;
  if (precioSpan) precioSpan.textContent = precio;

  const totalesSection = document.getElementById("totales");
  if (totalesSection) {
    if (carrito.length > 0) {
      totalesSection.classList.remove("escondido");
    } else {
      totalesSection.classList.add("escondido");
    }
  }
}

function revisarMensajeVacio() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const mensajeVacio = document.getElementById("carrito-vacio");
  const listaCarrito = document.getElementById("lista-carrito");

  if (carrito.length === 0) {
    if (mensajeVacio) mensajeVacio.style.display = "block";
    if (listaCarrito) listaCarrito.style.display = "none";
  } else {
    if (mensajeVacio) mensajeVacio.style.display = "none";
    if (listaCarrito) listaCarrito.style.display = "block";
  }
}

function reiniciarCarrito() {
  localStorage.removeItem("carrito");
  actualizarNumeroCarrito();
  mostrarCarrito();
  actualizarTotales();
  revisarMensajeVacio();
}

function comprarCarrito() {
  alert("¡Gracias por tu compra!");
  reiniciarCarrito();
}
