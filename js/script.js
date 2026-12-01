
// 1. Arreglo de objetos con los productos
const productos = [
    {
        id: 1,
        nombre: "Hamburguesa Clásica",
        precio: 8500,
        imagen: "../images/hamburguesa clasica.jpg"
    },
    {
        id: 2,
        nombre: "Hamburguesa con Queso",
        precio: 9200,
        imagen: "../images/hamburguesa con queso.jpg"
    },
    {
        id: 3,
        nombre: "Hamburguesa Doble",
        precio: 11000,
        imagen: "../images/hamburguesa doble.jpg"
    },
    {
        id: 4,
        nombre: "Hamburguesa BBQ",
        precio: 10500,
        imagen: "../images/hamburguesa bbq.jpg"
    },
    {
        id: 5,
        nombre: "Hamburguesa Veggie",
        precio: 9000,
        imagen: "../images/hamburguesa veggie.jpg"
    }
];

// 2. Inicialización
document.addEventListener("DOMContentLoaded", function () {
    mostrarProductos();
    cargarCarrito();

    const botonVaciar = document.getElementById("vaciar-carrito");

    botonVaciar.addEventListener("click", function () {
        localStorage.removeItem("carrito");
        cargarCarrito();
    });
});

// 3. Mostrar productos dinámicamente
function mostrarProductos() {
    const contenedor = document.getElementById("contenedor-productos");

    productos.forEach(function (producto) {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card-producto");

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p class="precio">$${producto.precio.toLocaleString("es-AR")}</p>
            <button class="btn-agregar">Agregar al carrito</button>
        `;

        const boton = tarjeta.querySelector(".btn-agregar");

        boton.addEventListener("click", function () {
            agregarAlCarrito(producto);
        });

        contenedor.appendChild(tarjeta);
    });
}

// 4. Agregar productos al carrito
function agregarAlCarrito(producto) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push(producto);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    cargarCarrito();
}

// 5. Eliminar un producto individualmente
function eliminarDelCarrito(indice) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.splice(indice, 1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    cargarCarrito();
}

// 6. Mostrar el carrito y calcular el total
function cargarCarrito() {
    const listaCarrito = document.getElementById("lista-carrito");
    const contador = document.getElementById("contador-productos");
    const totalElemento = document.getElementById("total-carrito");

    listaCarrito.innerHTML = "";

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let total = 0;

    carrito.forEach(function (producto, indice) {
        const li = document.createElement("li");

        const descripcion = document.createElement("span");
        descripcion.textContent =
            producto.nombre + " - $" +
            producto.precio.toLocaleString("es-AR");

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("btn-eliminar");

        botonEliminar.addEventListener("click", function () {
            eliminarDelCarrito(indice);
        });

        li.appendChild(descripcion);
        li.appendChild(botonEliminar);

        listaCarrito.appendChild(li);

        total += producto.precio;
    });

    contador.textContent = carrito.length;
    totalElemento.textContent = total.toLocaleString("es-AR");
}
