
"use strict";

// =============================================
// CONFIGURACION GENERAL
// =============================================

const CLAVE_STORAGE = "palabras";

const MAX_ERRORES = 6;

const ABECEDARIO = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

const COLOR_DIBUJO = "#0A3871";


// =============================================
// VARIABLES DEL JUEGO
// =============================================

let palabras = [];

let palabraSecreta = "";

let letrasSeleccionadas = new Set();

let errores = 0;

let juegoTerminado = true;


// =============================================
// ELEMENTOS HTML
// =============================================

const canvas = document.getElementById("ahorcado");

const pincel = canvas.getContext("2d");

const teclado = document.getElementById("teclado");

const palabraOculta = document.getElementById("palabra-oculta");

const intentos = document.getElementById("intentos");

const progreso = document.getElementById("progreso");

const estadoPartida = document.getElementById("estado-partida");

const textoErrores = document.getElementById("errores");

const estadoBiblioteca = document.getElementById("estado-biblioteca");

const textoPista = document.getElementById("texto-pista");

const btnPista = document.getElementById("btn-pista");

const resultado = document.getElementById("resultado");

const areaJuego = document.getElementById("area-juego");

const sinPalabras = document.getElementById("sin-palabras");

const btnNuevoJuego = document.getElementById("nuevo-juego");


// =============================================
// NORMALIZAR PALABRAS
// =============================================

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


// =============================================
// RECUPERAR PALABRAS DEL NAVEGADOR
// =============================================

function obtenerPalabras() {

    const datos = localStorage.getItem(CLAVE_STORAGE);

    const palabrasGuardadas = JSON.parse(datos || "[]");

    if (!Array.isArray(palabrasGuardadas)) {

        throw new Error(
            "Formato de biblioteca incorrecto."
        );

    }

    return [...new Set(

        palabrasGuardadas
            .filter(p => typeof p === "string")
            .map(normalizarPalabra)
            .filter(p => /^[A-ZÑ]{2,30}$/.test(p))

    )];

}


// =============================================
// CARGAR BIBLIOTECA
// =============================================

function cargarBiblioteca() {

    try {

        palabras = obtenerPalabras();

        // NO EXISTEN PALABRAS

        if (palabras.length === 0) {

            estadoBiblioteca.textContent =
                "No hay palabras registradas.";

            estadoBiblioteca.className =
                "biblioteca-vacia";

            document.getElementById(
                "titulo-sin-palabras"
            ).textContent =
                "No hay palabras registradas";

            document.getElementById(
                "mensaje-sin-palabras"
            ).textContent =
                "Agrega palabras antes de comenzar a jugar.";

            sinPalabras.hidden = false;

            areaJuego.hidden = true;

            juegoTerminado = true;

            return false;

        }

        // EXISTEN PALABRAS

        estadoBiblioteca.textContent =
            palabras.length === 1
                ? "1 palabra registrada"
                : `${palabras.length} palabras registradas`;

        estadoBiblioteca.className =
            "biblioteca-disponible";

        sinPalabras.hidden = true;

        areaJuego.hidden = false;

        return true;

    } catch (error) {

        palabras = [];

        juegoTerminado = true;

        estadoBiblioteca.textContent =
            "No se pudo acceder a las palabras.";

        estadoBiblioteca.className =
            "biblioteca-vacia";

        document.getElementById(
            "titulo-sin-palabras"
        ).textContent =
            "Biblioteca no disponible";

        document.getElementById(
            "mensaje-sin-palabras"
        ).textContent =
            "Revisa el almacenamiento local del navegador.";

        sinPalabras.hidden = false;

        areaJuego.hidden = true;

        console.error(error);

        return false;

    }

}


// =============================================
// SELECCIONAR PALABRA ALEATORIA
// =============================================

function seleccionarPalabra() {

    // Evitar repetir la palabra anterior
    // cuando hay otras palabras disponibles.

    let disponibles = palabras.filter(
        palabra => palabra !== palabraSecreta
    );

    if (disponibles.length === 0) {

        disponibles = palabras;

    }

    const indice = Math.floor(
        Math.random() * disponibles.length
    );

    return disponibles[indice];

}


// =============================================
// DIBUJAR LINEA EN CANVAS
// =============================================

function dibujarLinea(x1, y1, x2, y2) {

    pincel.beginPath();

    pincel.strokeStyle = COLOR_DIBUJO;

    pincel.lineWidth = 5;

    pincel.lineCap = "round";

    pincel.moveTo(x1, y1);

    pincel.lineTo(x2, y2);

    pincel.stroke();

}


// =============================================
// DIBUJAR ESTRUCTURA DEL AHORCADO
// =============================================

function dibujarBase() {

    pincel.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // BASE HORIZONTAL

    dibujarLinea(80, 285, 245, 285);

    // POSTE VERTICAL

    dibujarLinea(130, 285, 130, 20);

    // BARRA SUPERIOR

    dibujarLinea(130, 20, 300, 20);

    // REFUERZO DIAGONAL

    dibujarLinea(130, 75, 185, 20);

    // CUERDA

    dibujarLinea(300, 20, 300, 80);

}


// =============================================
// DIBUJAR PERSONAJE
// =============================================

function dibujarAhorcado() {

    dibujarBase();

    // ERROR 1: CABEZA

    if (errores >= 1) {

        pincel.beginPath();

        pincel.lineWidth = 5;

        pincel.strokeStyle = COLOR_DIBUJO;

        pincel.arc(
            300,
            112,
            32,
            0,
            Math.PI * 2
        );

        pincel.stroke();

    }

    // ERROR 2: CUERPO

    if (errores >= 2) {

        dibujarLinea(300, 144, 300, 215);

    }

    // ERROR 3: BRAZO IZQUIERDO

    if (errores >= 3) {

        dibujarLinea(300, 160, 255, 190);

    }

    // ERROR 4: BRAZO DERECHO

    if (errores >= 4) {

        dibujarLinea(300, 160, 345, 190);

    }

    // ERROR 5: PIERNA IZQUIERDA

    if (errores >= 5) {

        dibujarLinea(300, 215, 260, 270);

    }

    // ERROR 6: PIERNA DERECHA

    if (errores >= 6) {

        dibujarLinea(300, 215, 340, 270);

    }

    canvas.setAttribute(
        "aria-label",
        `Dibujo del ahorcado: ${errores} de ${MAX_ERRORES} errores`
    );

}


// =============================================
// GENERAR ABECEDARIO
// =============================================

function generarTeclado() {

    teclado.replaceChildren();

    ABECEDARIO.split("").forEach(letra => {

        const boton = document.createElement("button");

        boton.type = "button";

        boton.className = "letra";

        boton.textContent = letra;

        boton.dataset.letra = letra;

        boton.setAttribute(
            "aria-label",
            `Seleccionar letra ${letra}`
        );

        boton.addEventListener("click", () => {

            seleccionarLetra(letra);

        });

        teclado.appendChild(boton);

    });

}


// =============================================
// MOSTRAR PALABRA OCULTA
// =============================================

function mostrarPalabra(revelar = false) {

    palabraOculta.replaceChildren();

    palabraSecreta.split("").forEach(letra => {

        const espacio = document.createElement("span");

        espacio.className = "letra-oculta";

        if (
            letrasSeleccionadas.has(letra) ||
            revelar
        ) {

            espacio.textContent = letra;

        }

        palabraOculta.appendChild(espacio);

    });

}


// =============================================
// ACTUALIZAR CONTADORES
// =============================================

function actualizarContadores() {

    const restantes = MAX_ERRORES - errores;

    intentos.textContent =
        `${restantes} / ${MAX_ERRORES}`;

    progreso.value = restantes;

    textoErrores.textContent =
        errores === 1
            ? "1 error cometido"
            : `${errores} errores cometidos`;

}


// =============================================
// SELECCIONAR LETRA
// =============================================

function seleccionarLetra(letra) {

    if (
        juegoTerminado ||
        letra.length !== 1 ||
        !ABECEDARIO.includes(letra) ||
        letrasSeleccionadas.has(letra)
    ) {

        return;

    }

    letrasSeleccionadas.add(letra);

    const boton = teclado.querySelector(
        `[data-letra="${letra}"]`
    );

    boton.disabled = true;

    // LETRA CORRECTA

    if (palabraSecreta.includes(letra)) {

        boton.classList.add("correcta");

        boton.setAttribute(
            "aria-label",
            `Letra ${letra}, correcta`
        );

    } else {

        // LETRA INCORRECTA

        boton.classList.add("incorrecta");

        boton.setAttribute(
            "aria-label",
            `Letra ${letra}, incorrecta`
        );

        errores++;

    }

    mostrarPalabra();

    actualizarContadores();

    dibujarAhorcado();

    verificarResultado();

}


// =============================================
// VERIFICAR RESULTADO
// =============================================

function verificarResultado() {

    const palabraCompleta = palabraSecreta
        .split("")
        .every(
            letra => letrasSeleccionadas.has(letra)
        );

    if (palabraCompleta) {

        finalizarJuego(true);

    } else if (errores >= MAX_ERRORES) {

        finalizarJuego(false);

    }

}


// =============================================
// FINALIZAR PARTIDA
// =============================================

function finalizarJuego(victoria) {

    juegoTerminado = true;

    // BLOQUEAR ABECEDARIO

    teclado.querySelectorAll("button").forEach(boton => {

        boton.disabled = true;

    });

    btnPista.disabled = true;

    resultado.hidden = false;

    // VICTORIA

    if (victoria) {

        estadoPartida.textContent = "¡Ganaste!";

        estadoPartida.style.color = "#16803D";

        resultado.className = "resultado-exito";

        resultado.textContent =
            "¡Felicidades! Descubriste la palabra.";

    } else {

        // DERROTA

        estadoPartida.textContent = "Juego terminado";

        estadoPartida.style.color = "#B42318";

        resultado.className = "resultado-error";

        resultado.textContent =
            `Perdiste. La palabra era: ${palabraSecreta}`;

        mostrarPalabra(true);

    }

}


// =============================================
// MOSTRAR PISTA
// =============================================

function mostrarPista() {

    if (juegoTerminado) {

        return;

    }

    if (textoPista.hidden) {

        textoPista.textContent =
            `La palabra contiene ${palabraSecreta.length} letras.`;

        textoPista.hidden = false;

        btnPista.textContent = "Ocultar pista";

    } else {

        textoPista.hidden = true;

        btnPista.textContent = "Mostrar pista";

    }

}


// =============================================
// INICIAR NUEVA PARTIDA
// =============================================

function iniciarJuego() {

    // RECUPERAR PALABRAS REGISTRADAS

    if (!cargarBiblioteca()) {

        return;

    }

    // SELECCIONAR NUEVA PALABRA

    palabraSecreta = seleccionarPalabra();

    // REINICIAR VARIABLES

    letrasSeleccionadas = new Set();

    errores = 0;

    juegoTerminado = false;

    // REINICIAR ESTADO

    estadoPartida.textContent = "En progreso";

    estadoPartida.style.color = "";

    // REINICIAR RESULTADO

    resultado.hidden = true;

    resultado.textContent = "";

    resultado.className = "";

    // REINICIAR PISTA

    textoPista.hidden = true;

    textoPista.textContent = "";

    btnPista.disabled = false;

    btnPista.textContent = "Mostrar pista";

    // GENERAR NUEVO JUEGO

    generarTeclado();

    mostrarPalabra();

    actualizarContadores();

    dibujarAhorcado();

}


// =============================================
// EVENTOS DE BOTONES
// =============================================

btnPista.addEventListener(
    "click",
    mostrarPista
);

btnNuevoJuego.addEventListener(
    "click",
    iniciarJuego
);


// =============================================
// SOPORTE PARA TECLADO FISICO
// =============================================

document.addEventListener("keydown", evento => {

    if (
        juegoTerminado ||
        evento.repeat ||
        evento.ctrlKey ||
        evento.altKey ||
        evento.metaKey ||
        evento.isComposing ||
        evento.key.length !== 1
    ) {

        return;

    }

    const letra = normalizarPalabra(evento.key);

    if (
        letra.length === 1 &&
        ABECEDARIO.includes(letra)
    ) {

        seleccionarLetra(letra);

    }

});


// =============================================
// INICIALIZAR EL JUEGO
// =============================================

iniciarJuego();
