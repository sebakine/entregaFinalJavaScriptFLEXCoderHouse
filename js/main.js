// Productos cargados del JSON
let productos = [];

// Objeto carrito con métodos para gestionar los productos
const Carrito = {
    items: JSON.parse(localStorage.getItem("carrito")) || [],

    guardar() {
        localStorage.setItem("carrito", JSON.stringify(this.items));
    },

    agregar(id) {
        const producto = productos.find(p => p.id === id);
        const existe = this.items.find(p => p.id === id);

        if (existe) {
            existe.cantidad++;
        } else {
            this.items.push({ ...producto, cantidad: 1 });
        }

        this.guardar();
    }
};

// Carga los productos desde el archivo JSON
async function cargarProductos() {
    try {
        const response = await fetch("./js/productos.json");

        if (!response.ok) {
            throw new Error("Error al cargar JSON");
        }

        productos = await response.json();
        renderProductos();

    } catch (error) {
        Swal.fire({
            title: "Error",
            text: "No se pudieron cargar los productos",
            icon: "error",
            confirmButtonColor: "#000000"
        });
    }
}

// Muestra los productos en el HTML
function renderProductos() {
    const contenedorProductos = document.getElementById("productos");
    contenedorProductos.innerHTML = "";

    const filtro = document.getElementById("filtroCategoria").value;

    const productosFiltrados = filtro === "todas"
        ? productos
        : productos.filter(p => p.categoria === filtro);

    productosFiltrados.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("card");

        const boton = document.createElement("button");
        boton.textContent = "Agregar al pedido";

        boton.addEventListener("click", () => {
            Carrito.agregar(producto.id);

            Swal.fire({
                title: "Agregado",
                text: "Producto añadido a tu selección",
                icon: "success",
                timer: 1200,
                showConfirmButton: false
            });
        });

        div.innerHTML = `
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio.toLocaleString('es-CL')}</p>
        `;

        div.appendChild(boton);
        contenedorProductos.appendChild(div);
    });
}

// Evento del filtro de categorías
const filtroCategoria = document.getElementById("filtroCategoria");

filtroCategoria.addEventListener("change", () => {
    renderProductos();
});

cargarProductos();