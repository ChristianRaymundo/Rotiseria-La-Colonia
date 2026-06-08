console.log("pago.js cargado");

// abrir modal al presionar "Finalizar compra"
document.getElementById("btn-finalizar").addEventListener("click", function () {
    document.getElementById("modal-pago").style.display = "flex";
});

// procesar formulario y abrir WhatsApp
document.getElementById("form-pago").addEventListener("submit", async function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const direccion = document.getElementById("direccion").value;
    const observaciones = document.getElementById("observaciones").value;

    const formaPago = document.querySelector('input[name="pago"]:checked').value;

    // obtener carrito guardado
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // detectar ruta
    const dentroDePages = window.location.href.includes("pages/");
    const basePath = dentroDePages ? "../" : "";

    try {

        // cargar productos.json
        const response = await fetch(basePath + "assets/productos.json");
        const productos = await response.json();

        let productosTexto = "";
        let total = 0;

        carrito.forEach(item => {
            const producto = productos.find(p => p.id === item.id);

            if (!producto) return;

            const subtotal = producto.categoria === "Empanadas"
                ? (producto.precio / 12) * item.cantidad
                : producto.precio * item.cantidad;

            total += subtotal;

            productosTexto +=
                `• ${producto.titulo} x${item.cantidad} - $${subtotal.toLocaleString("es-AR")}\n`;
        });

        // reemplazar por el número real de la rotisería
        const numeroRotiseria = "5493516298300";

        const mensaje =
`🍕 NUEVO PEDIDO - ROTISERÍA LA COLONIA

👥 Cliente: ${nombre}
📱 Teléfono: ${telefono}
📍 Dirección: ${direccion}

🛒 PRODUCTOS:
${productosTexto}

💰 TOTAL: $${total.toLocaleString("es-AR")}

💳 Forma de pago: ${formaPago}

📝 Observaciones:
${observaciones || "Sin observaciones"}`;

        const url = `https://wa.me/${numeroRotiseria}?text=${encodeURIComponent(mensaje)}`;

        // abrir WhatsApp
        window.open(url, "_blank");

        // vaciar carrito
        localStorage.removeItem("carrito");

        // cerrar modal
        cerrarModal();

        // redirigir a gracias.html
        setTimeout(() => {
            window.location.href = "gracias.html";
        }, 500);

    } catch (error) {
        console.error("Error al generar el pedido:", error);
        alert("Ocurrió un error al generar el pedido.");
    }
});

// función para cerrar modal
function cerrarModal() {
    document.getElementById("modal-pago").style.display = "none";
}