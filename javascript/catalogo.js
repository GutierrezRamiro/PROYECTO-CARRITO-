const productos = [
  { id: 1, nombre: "Audifonos REDMI BUDS6", img: "img/1.png", precio: 150 },
  { id: 2, nombre: "Tablet XIAOMI PAD", img: "img/2.png", precio: 3600 },
  { id: 3, nombre: "Audifonos REDMI BUDS LITE", img: "img/3.png", precio: 500 },
  { id: 4, nombre: "Tablet REDMI PAD", img: "img/4.png", precio: 1500 },
  { id: 5, nombre: "Reloj WATCH ACTIVE", img: "img/5.jpg", precio: 600 },
  { id: 6, nombre: "Celular Samsung A52", img: "img/6.jpg", precio: 2000 },
  { id: 7, nombre: "Band XIAOMI", img: "img/8.png", precio: 1000 },
  { id: 8, nombre: "Celular HONNOR 200", img: "img/9.png", precio: 3000 }
];

function crearTarjetasProductosInicio(productos) {
  const contenedor = document.getElementById("productos-contenedor");
  productos.forEach(producto => {
    const tarjeta = document.createElement("div");
    tarjeta.classList = "tarjeta-producto";
    tarjeta.innerHTML = `
      <img src="${producto.img}">
      <h3>${producto.nombre}</h3>
      <p class="precio">$${producto.precio}</p>
      <button>Agregar al carrito</button>
    `;
    tarjeta.querySelector("button").addEventListener("click", () => {
      agregarAlCarrito(producto);
    });
    contenedor.appendChild(tarjeta);
  });
}


crearTarjetasProductosInicio(productos);
actualizarNumeroCarrito();

