// Referencias al DOM
const contenedorCarrito = document.getElementById("contenedorCarrito");
const totalElemento = document.getElementById("total");
const botonVaciar = document.getElementById("vaciarCarrito");
const botonFinalizar = document.getElementById("finalizarCompra");

// Objeto carrito con métodos para gestionar los productos
const Carrito = {
    items: JSON.parse(localStorage.getItem("carrito")) || [],

    guardar() {
        localStorage.setItem("carrito", JSON.stringify(this.items));
    },

    vaciar() {
        this.items = [];
        localStorage.removeItem("carrito");
    },

    cambiarCantidad(id, cambio) {
        const producto = this.items.find(p => p.id === id);

        if (!producto) return;

        producto.cantidad += cambio;

        if (producto.cantidad <= 0) {
            this.items = this.items.filter(p => p.id !== id);
        }

        this.guardar();
    },

    calcularTotal() {
        return this.items.reduce((acc, prod) => acc + prod.precio * prod.cantidad, 0);
    },

    tieneProductos() {
        return this.items.length > 0;
    }
};

// Muestra los productos del carrito
function mostrarCarrito() {
    contenedorCarrito.innerHTML = "";

    if (!Carrito.tieneProductos()) {
        contenedorCarrito.innerHTML = "<p>Tu selección está vacía. Agrega productos a tu carrito para comprar</p>";
        totalElemento.textContent = "";
        return;
    }

    Carrito.items.forEach(producto => {
        if (!producto.cantidad) {
            producto.cantidad = 1;
        }

        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <div>
                <h3>${producto.nombre}</h3>
                <p>$${producto.precio.toLocaleString('es-CL')} x ${producto.cantidad}</p>
            </div>
        `;

        const divBotones = document.createElement("div");
        divBotones.classList.add("botones-cantidad");

        const btnRestar = document.createElement("button");
        btnRestar.textContent = "-";
        btnRestar.addEventListener("click", () => {
            Carrito.cambiarCantidad(producto.id, -1);
            mostrarCarrito();
        });

        const btnSumar = document.createElement("button");
        btnSumar.textContent = "+";
        btnSumar.addEventListener("click", () => {
            Carrito.cambiarCantidad(producto.id, 1);
            mostrarCarrito();
        });

        divBotones.appendChild(btnRestar);
        divBotones.appendChild(btnSumar);
        div.appendChild(divBotones);

        contenedorCarrito.appendChild(div);
    });

    const total = Carrito.calcularTotal();
    totalElemento.textContent = `Total: $${total.toLocaleString('es-CL')}`;
}

// vaciar carrito
botonVaciar.addEventListener("click", () => {
    Carrito.vaciar();
    mostrarCarrito();
});

// finalizar compra
botonFinalizar.addEventListener("click", () => {
    if (!Carrito.tieneProductos()) {
        Swal.fire({
            title: "Selección vacía",
            text: "Agrega productos antes de finalizar",
            icon: "info",
            confirmButtonColor: "#000000"
        });
        return;
    }

    Carrito.vaciar();
    mostrarCarrito();

    Swal.fire({
        title: "¡Pedido confirmado!",
        text: "Gracias por preferir nuestro café.",
        icon: "success",
        confirmButtonColor: "#000000"
    });
});

mostrarCarrito();