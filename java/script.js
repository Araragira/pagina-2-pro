/* Vivileza */
const productos = [
    { nombre: "Papel bond A4 75g", categoria: "Papelería y Archivos", precio: 22.00, icono: "A4" },
    { nombre: "Cuaderno Cuadriculado A4 170 hojas", categoria: "Cuadernos y Libretas", precio: 25.50, icono: "CUA" },
    { nombre: "Lapicero Faber Castell Trilux x12", categoria: "Escritura", precio: 9.80, icono: "FAB" },
    { nombre: "Plumón Crayola Super Tips x100", categoria: "Escritura", precio: 109.90, icono: "CRY" },
    { nombre: "Piñata Unicornio", categoria: "Piñatas", precio: 25.00, icono: "UNI" },
    { nombre: "Piñata Dinosaurio", categoria: "Piñatas", precio: 26.00, icono: "DIN" },
    { nombre: "Globos Metalizados Pack 10", categoria: "Globos", precio: 15.00, icono: "MET" },
    { nombre: "Globos Látex Surtidos Pack 50", categoria: "Globos", precio: 12.00, icono: "LAT" },
    { nombre: "Serpentinas de Colores", categoria: "Decoración", precio: 7.00, icono: "SER" },
    { nombre: "Confeti Multicolor", categoria: "Decoración", precio: 5.50, icono: "CON" },
    { nombre: "Velas Número 0-9", categoria: "Repostería", precio: 3.50, icono: "VEL" },
    { nombre: "Platos Desechables Pack 20", categoria: "Desechables", precio: 10.00, icono: "PLA" }
];

function obtenerCarrito() { return JSON.parse(localStorage.getItem("carrito")) || []; }
function guardarCarrito(carrito) { localStorage.setItem("carrito", JSON.stringify(carrito)); }

function agregarCarrito(nombre, precio) {
    const carrito = obtenerCarrito();
    const existe = carrito.find(p => p.nombre === nombre);
    if (existe) {
        existe.cantidad = (existe.cantidad || 1) + 1;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    guardarCarrito(carrito);
    if (typeof mostrarCarrito === "function") mostrarCarrito();
}

function mostrarCarrito() {
    const carrito = obtenerCarrito();
    const contenedor = document.getElementById("carrito");
    if (!contenedor) return;
    let total = 0;
    if (carrito.length === 0) {
        contenedor.innerHTML = "<p style='color:#6b7c93'>El carrito está vacío.</p>";
        document.getElementById("total").textContent = "0.00";
        return;
    }
    contenedor.innerHTML = "";
    carrito.forEach((p, i) => {
        p.cantidad = p.cantidad || 1;
        const subtotal = p.precio * p.cantidad;
        total += subtotal;
        const el = document.createElement("div");
        el.className = "tarjeta item-carrito";
        el.innerHTML = `
            <div class="item-cabecera">
                <h3>${p.nombre}</h3>
                <button class="btn-eliminar" onclick="eliminarProducto(${i})">Eliminar</button>
            </div>
            <p class="item-precio">Precio unitario: S/ ${p.precio.toFixed(2)}</p>
            <div class="item-controles">
                <div class="cantidad-control">
                    <button type="button" onclick="disminuirCantidad(${i})" aria-label="Quitar una unidad">−</button>
                    <span class="cantidad-valor" id="cant-${i}">${p.cantidad}</span>
                    <button type="button" onclick="aumentarCantidad(${i})" aria-label="Agregar una unidad">+</button>
                </div>
                <span class="item-subtotal">Subtotal: S/ ${subtotal.toFixed(2)}</span>
            </div>`;
        contenedor.appendChild(el);
    });
    document.getElementById("total").textContent = total.toFixed(2);
}

function aumentarCantidad(i) {
    const carrito = obtenerCarrito();
    carrito[i].cantidad = (carrito[i].cantidad || 1) + 1;
    guardarCarrito(carrito);
    mostrarCarrito();
}

function disminuirCantidad(i) {
    const carrito = obtenerCarrito();
    carrito[i].cantidad = (carrito[i].cantidad || 1) - 1;
    if (carrito[i].cantidad <= 0) {
        carrito.splice(i, 1);
    }
    guardarCarrito(carrito);
    mostrarCarrito();
}

function eliminarProducto(i) {
    const carrito = obtenerCarrito();
    carrito.splice(i, 1);
    guardarCarrito(carrito);
    mostrarCarrito();
}

function cargarDestacados() {
    const cont = document.getElementById("destacados");
    if (!cont) return;
    cont.innerHTML = productos.slice(0, 6).map(p => `
        <div class="producto">
            <div class="imagen">${p.icono}</div>
            <h3>${p.nombre}</h3>
            <p>Categoría: ${p.categoria}</p>
            <p class="precio">S/ ${p.precio.toFixed(2)}</p>
            <button onclick="agregarCarrito('${p.nombre}', ${p.precio})">Agregar al carrito</button>
        </div>`).join("");
}

function buscarProducto() {
    const texto = document.getElementById("busqueda").value.toLowerCase();
    const categoria = document.getElementById("categoria").value;
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
    const Cats = [...new Set(productos.map(p => p.categoria))];
    const sel = document.getElementById("categoria");
    if (sel.options.length <= Cats.length + 1) {
        sel.innerHTML = '<option value="todos">Todas las categorías</option>' +
            Cats.map(c => `<option value="${c}">${c}</option>`).join("");
        sel.value = categoria;
    }
    const encontrados = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto) &&
        (categoria === "todos" || p.categoria === categoria)
    );
    if (encontrados.length === 0) {
        resultado.innerHTML = "<p>No se encontraron productos.</p>";
        return;
    }
    resultado.innerHTML = encontrados.map(p => `
        <div class="producto">
            <div class="imagen">${p.icono}</div>
            <h3>${p.nombre}</h3>
            <p>Categoría: ${p.categoria}</p>
            <p class="precio">S/ ${p.precio.toFixed(2)}</p>
            <button onclick="agregarCarrito('${p.nombre}', ${p.precio})">Agregar al carrito</button>
        </div>`).join("");
}

function realizarPago() {
    const opciones = document.getElementsByName("pago");
    let metodo = "";
    for (const opcion of opciones) if (opcion.checked) metodo = opcion.value;
    if (metodo === "") return alert("Seleccione un método de pago.");
    if (obtenerCarrito().length === 0) return alert("El carrito está vacío.");
    alert("Pago realizado correctamente.\nMétodo: " + metodo);
    localStorage.removeItem("carrito");
}

function registrarUsuario() {
    const nombre = document.getElementById("registroNombre").value;
    const correo = document.getElementById("registroCorreo").value;
    const clave = document.getElementById("registroClave").value;
    if (!nombre || !correo || !clave) return alert("Complete todos los campos.");
    localStorage.setItem("usuario", JSON.stringify({ nombre, correo, clave }));
    alert("Registro realizado correctamente.");
    window.location.href = "login.html";
}

function iniciarSesion() {
    const correo = document.getElementById("loginCorreo").value;
    const clave = document.getElementById("loginClave").value;
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    if (usuario === null) return alert("No existe un usuario registrado.");
    if (correo === usuario.correo && clave === usuario.clave) {
        alert("Bienvenido, " + usuario.nombre);
        window.location.href = "../index.html";
    } else {
        alert("Correo o contraseña incorrectos.");
    }
}

function enviarMensajeContacto() {
    const nombre = document.getElementById("nombreContacto").value;
    const correo = document.getElementById("correoContacto").value;
    const mensaje = document.getElementById("mensajeContacto").value;
    if (!nombre || !correo || !mensaje) return alert("Complete todos los campos.");
    alert("Mensaje enviado correctamente.");
    document.getElementById("nombreContacto").value = "";
    document.getElementById("correoContacto").value = "";
    document.getElementById("mensajeContacto").value = "";
}

function abrirChat() { document.getElementById("ventanaChat").style.display = "block"; }
function cerrarChat() { document.getElementById("ventanaChat").style.display = "none"; }
function enviarMensaje() {
    const input = document.getElementById("mensajeUsuario");
    const mensaje = input.value.trim();
    if (mensaje === "") return;
    const chat = document.getElementById("chatMensajes");
    chat.innerHTML += `<div class="mensaje-usuario">${mensaje}</div>`;
    input.value = "";
    setTimeout(() => {
        chat.innerHTML += `<div class="mensaje-bot">Gracias por escribirnos. Te respondemos de lunes a sábado, de 9:00 a 20:00.</div>`;
        chat.scrollTop = chat.scrollHeight;
    }, 500);
}
function enviarConEnter(e) { if (e.key === "Enter") enviarMensaje(); }

/* ---------- Libro de reclamaciones ---------- */
function enviarReclamacion() {
    const nombre = document.getElementById("recNombre").value.trim();
    const correo = document.getElementById("recCorreo").value.trim();
    const tipo = document.getElementById("recTipo").value;
    const detalle = document.getElementById("recDetalle").value.trim();
    if (!nombre || !correo || !detalle) return alert("Complete nombre, correo y detalle.");

    const lista = JSON.parse(localStorage.getItem("reclamaciones")) || [];
    const codigo = "REC-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" +
                   String(lista.length + 1).padStart(4, "0");
    lista.unshift({ codigo, nombre, correo, tipo, detalle, fecha: new Date().toLocaleString("es-PE") });
    localStorage.setItem("reclamaciones", JSON.stringify(lista));

    document.getElementById("recCodigo").textContent = codigo;
    document.getElementById("recConfirmacion").style.display = "block";
    document.getElementById("recNombre").value = "";
    document.getElementById("recCorreo").value = "";
    document.getElementById("recDetalle").value = "";
}

/* ---------- Flotantes en todas las páginas ---------- */
function crearFlotantes() {
    if (document.querySelector(".chatbot-contenedor")) return;

    const libro = document.createElement("a");
    libro.href = "reclamaciones.html";
    libro.className = "libro-reclamaciones";
    libro.title = "Libro de reclamaciones";
    libro.innerHTML = '<div class="icono-libro">VR</div><span>Libro de<br>reclamaciones<br>virtual</span>';

    const chat = document.createElement("div");
    chat.className = "chatbot-contenedor";
    chat.innerHTML = `
        <button class="boton-chatbot" onclick="abrirChat()" aria-label="Abrir chat">Chat</button>
        <div class="texto-chatbot">Chat <span></span></div>
        <div class="ventana-chat" id="ventanaChat">
            <div class="chat-header"><strong>Chat Vivileza</strong><button onclick="cerrarChat()">&#215;</button></div>
            <div class="chat-mensajes" id="chatMensajes">
                <div class="mensaje-bot">Hola. ¿Buscas útiles escolares o artículos para una celebración?</div>
            </div>
            <div class="chat-input">
                <input type="text" id="mensajeUsuario" placeholder="Escribe tu mensaje..." onkeypress="enviarConEnter(event)">
                <button onclick="enviarMensaje()">Enviar</button>
            </div>
        </div>`;

    document.body.appendChild(libro);
    document.body.appendChild(chat);
}
document.addEventListener("DOMContentLoaded", crearFlotantes);
