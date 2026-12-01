// 1. Arreglo de objetos con los productos de Don Burger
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

// 2. Cuando la página termina de cargar, mostramos los productos y el carrito guardado
document.addEventListener("DOMContentLoaded", function () {
    mostrarProductos();
    cargarCarrito();

    // Evento para el botón de vaciar carrito
    const botonVaciar = document.getElementById("vaciar-carrito");
    botonVaciar.addEventListener("click", function () {
        localStorage.removeItem("carrito");
        cargarCarrito();
    });
});

// 3. Función para dibujar las tarjetas de productos en el HTML (DOM)
function mostrarProductos() {
    const contenedor = document.getElementById("contenedor-productos");

    productos.forEach(function (producto) {
        // Creamos la tarjeta
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card-producto");

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p class="precio">$${producto.precio}</p>
            <button class="btn-agregar">Agregar al carrito</button>
        `;

        // Escuchamos el clic en el botón de esta tarjeta
        const boton = tarjeta.querySelector(".btn-agregar");
        boton.addEventListener("click", function () {
            agregarAlCarrito(producto);
        });

        // Agregamos la tarjeta al contenedor en la página
        contenedor.appendChild(tarjeta);
    });
}

// 4. Función para guardar un producto en localStorage
function agregarAlCarrito(producto) {
    // Leemos lo que ya había en localStorage (o creamos una lista vacía si no hay nada)
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // Agregamos la hamburguesa elegida
    carrito.push(producto);

    // Guardamos la lista actualizada convirtiéndola a texto con JSON.stringify
    localStorage.setItem("carrito", JSON.stringify(carrito));

    // Actualizamos lo que se ve en pantalla
    cargarCarrito();
}

// 5. Función para mostrar los productos guardados en el apartado Carrito
function cargarCarrito() {
    const listaCarrito = document.getElementById("lista-carrito");
    const contador = document.getElementById("contador-productos");
    const totalElemento = document.getElementById("total-carrito");

    // Limpiamos la lista visual antes de volver a dibujarla
    listaCarrito.innerHTML = "";

    // Recuperamos los datos de localStorage
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let total = 0;

    // Recorremos el carrito y creamos cada ítem de la lista
    for (let i = 0; i < carrito.length; i++) {
        const producto = carrito[i];
        const li = document.createElement("li");
        li.textContent = producto.nombre + " - $" + producto.precio;
        listaCarrito.appendChild(li);

        total += producto.precio;
    }

    // Actualizamos el contador y el precio total
    contador.textContent = carrito.length;
    totalElemento.textContent = total;
}