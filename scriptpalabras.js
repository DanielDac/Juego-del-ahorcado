
// ==========================================
// ADMINISTRADOR DE PALABRAS
// JUEGO DEL AHORCADO
// ==========================================

"use strict";

const CLAVE_STORAGE = "palabras";

// ELEMENTOS HTML

const formulario = document.getElementById("formulario-palabras");
const entrada = document.getElementById("nueva-palabra");
const lista = document.getElementById("lista-palabras");
const contador = document.getElementById("contador");
const total = document.getElementById("total-palabras");
const mensaje = document.getElementById("mensaje");
const estadoVacio = document.getElementById("estado-vacio");


// ==========================================
// RECUPERAR PALABRAS
// ==========================================

function obtenerPalabras() {

    const datos = localStorage.getItem(CLAVE_STORAGE);

    if (datos === null) {
        return [];
    }

    const palabrasGuardadas = JSON.parse(datos);

    if (
        !Array.isArray(palabrasGuardadas) ||
        !palabrasGuardadas.every(p => typeof p === "string")
    ) {
        throw new Error("Formato de almacenamiento incorrecto.");
    }

    return palabrasGuardadas;
}


// ==========================================
// GUARDAR PALABRAS EN LOCALSTORAGE
// ==========================================

function almacenarPalabras(palabras) {

    localStorage.setItem(
        CLAVE_STORAGE,
        JSON.stringify(palabras)
    );

}


// ==========================================
// NORMALIZAR PALABRAS
// ==========================================

function normalizarPalabra(texto) {

    const equivalencias = {
        "Á": "A",
        "É": "E",
        "Í": "I",
        "Ó": "O",
        "Ú": "U",
        "Ü": "U"
    };

    return texto
        .trim()
        .toUpperCase()
        .normalize("NFC")
        .replace(
            /[ÁÉÍÓÚÜ]/g,
            letra => equivalencias[letra]
        );

}


// ==========================================
// MOSTRAR NOTIFICACIONES
// ==========================================

function mostrarMensaje(texto, tipo = "exito") {

    mensaje.textContent = texto;

    mensaje.className = tipo === "error"
        ? "mensaje-error"
        : "mensaje-exito";

}


// ==========================================
// AGREGAR PALABRA
// ==========================================

function agregarPalabra(evento) {

    evento.preventDefault();

    const palabra = normalizarPalabra(entrada.value);

    // Validar longitud

    if (palabra.length < 2 || palabra.length > 30) {

        mostrarMensaje(
            "La palabra debe tener entre 2 y 30 letras.",
            "error"
        );

        return;
    }

    // Validar caracteres

    if (!/^[A-ZÑ]+$/.test(palabra)) {

        mostrarMensaje(
            "No se permiten números, espacios ni símbolos.",
            "error"
        );

        return;
    }

    try {

        const palabras = obtenerPalabras();

        // Evitar duplicados

        if (palabras.some(p => normalizarPalabra(p) === palabra)) {

            mostrarMensaje(
                "La palabra ya está registrada.",
                "error"
            );

            return;
        }

        palabras.push(palabra);

        almacenarPalabras(palabras);

        entrada.value = "";

        actualizarInterfaz();

        mostrarMensaje(
            `"${palabra}" se guardó correctamente.`
        );

        entrada.focus();

    } catch (error) {

        mostrarMensaje(
            "No fue posible guardar la palabra en el navegador.",
            "error"
        );

        console.error(error);
    }

}


// ==========================================
// ELIMINAR PALABRA
// ==========================================

function eliminarPalabra(palabra) {

    const confirmar = window.confirm(
        `¿Deseas eliminar la palabra "${palabra}"?`
    );

    if (!confirmar) {
        return;
    }

    try {

        const palabras = obtenerPalabras();

        const nuevasPalabras = palabras.filter(
            elemento => elemento !== palabra
        );

        almacenarPalabras(nuevasPalabras);

        actualizarInterfaz();

        mostrarMensaje(
            `"${palabra}" se eliminó correctamente.`
        );

    } catch (error) {

        mostrarMensaje(
            "No fue posible eliminar la palabra.",
            "error"
        );

        console.error(error);
    }

}


// ==========================================
// CREAR ELEMENTO VISUAL
// ==========================================

function crearElementoPalabra(palabra, indice) {

    const item = document.createElement("article");

    item.className = "palabra-item";

    // NUMERO

    const numero = document.createElement("span");

    numero.className = "palabra-numero";

    numero.textContent = String(indice + 1).padStart(2, "0");

    // INFORMACION

    const informacion = document.createElement("div");

    informacion.className = "palabra-informacion";

    const nombre = document.createElement("strong");

    nombre.className = "palabra-nombre";

    nombre.textContent = palabra;

    const detalle = document.createElement("span");

    detalle.className = "palabra-detalle";

    detalle.textContent = `${palabra.length} letras`;

    informacion.append(nombre, detalle);

    // BOTON ELIMINAR

    const boton = document.createElement("button");

    boton.type = "button";

    boton.className = "btn-eliminar";

    boton.title = "Eliminar palabra";

    boton.setAttribute(
        "aria-label",
        `Eliminar palabra ${palabra}`
    );

    boton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round">
            <path d="M3 6h18"/>
            <path d="M8 6V3h8v3"/>
            <path d="M5 6l1 15h12l1-15"/>
            <path d="M10 10v7"/>
            <path d="M14 10v7"/>
        </svg>
    `;

    boton.addEventListener("click", function () {

        eliminarPalabra(palabra);

    });

    item.append(numero, informacion, boton);

    return item;

}


// ==========================================
// ACTUALIZAR INTERFAZ
// ==========================================

function actualizarInterfaz() {

    const palabras = obtenerPalabras();

    // Limpiar listado anterior

    lista.replaceChildren();

    // Ordenar alfabeticamente

    palabras.sort(
        (a, b) => a.localeCompare(b, "es")
    );

    // Actualizar contador

    contador.textContent = palabras.length;

    total.textContent = palabras.length === 1
        ? "1 palabra"
        : `${palabras.length} palabras`;

    // Mostrar estado vacio

    estadoVacio.hidden = palabras.length !== 0;

    // Generar listado

    palabras.forEach(function (palabra, indice) {

        const elemento = crearElementoPalabra(
            palabra,
            indice
        );

        lista.appendChild(elemento);

    });

}


// ==========================================
// EVENTOS
// ==========================================

formulario.addEventListener(
    "submit",
    agregarPalabra
);


// ==========================================
// SINCRONIZAR ENTRE PESTAÑAS
// ==========================================

window.addEventListener("storage", function (evento) {

    if (evento.key === CLAVE_STORAGE || evento.key === null) {

        try {

            actualizarInterfaz();

        } catch (error) {

            mostrarMensaje(
                "No fue posible actualizar las palabras.",
                "error"
            );

            console.error(error);
        }
    }

});


// ==========================================
// INICIALIZAR PAGINA
// ==========================================

try {

    actualizarInterfaz();

} catch (error) {

    mostrarMensaje(
        "No fue posible acceder al almacenamiento local.",
        "error"
    );

    formulario.querySelector("button").disabled = true;

    console.error(error);

}
