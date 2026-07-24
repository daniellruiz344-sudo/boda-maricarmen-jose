 /* =====================================================
   INVITACIÓN DE BODA
   Maricarmen & José Armando
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    /* =================================================
   CUENTA REGRESIVA DE LA BODA
================================================= */

const fechaBoda = new Date("2026-12-26T15:30:00-06:00").getTime();

const diasElemento = document.getElementById("dias");
const horasElemento = document.getElementById("horas");
const minutosElemento = document.getElementById("minutos");
const segundosElemento = document.getElementById("segundos");

function actualizarCuentaRegresiva() {
    const ahora = Date.now();
    const distancia = fechaBoda - ahora;

    if (
        !diasElemento ||
        !horasElemento ||
        !minutosElemento ||
        !segundosElemento
    ) {
        return;
    }

    if (distancia <= 0) {
        diasElemento.textContent = "00";
        horasElemento.textContent = "00";
        minutosElemento.textContent = "00";
        segundosElemento.textContent = "00";
        return;
    }

    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor(
        (distancia % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );
    const minutos = Math.floor(
        (distancia % (1000 * 60 * 60)) /
        (1000 * 60)
    );
    const segundos = Math.floor(
        (distancia % (1000 * 60)) /
        1000
    );

    diasElemento.textContent = String(dias).padStart(2, "0");
    horasElemento.textContent = String(horas).padStart(2, "0");
    minutosElemento.textContent = String(minutos).padStart(2, "0");
    segundosElemento.textContent = String(segundos).padStart(2, "0");
}

actualizarCuentaRegresiva();
setInterval(actualizarCuentaRegresiva, 1000);
 /* =================================================
   NAVEGACIÓN ENTRE HOJAS
================================================= */

const botonesNavegacion = document.querySelectorAll("[data-destino]");

botonesNavegacion.forEach((boton) => {
    boton.addEventListener("click", () => {
        const destinoId = boton.dataset.destino;
        const destino = document.getElementById(destinoId);

        if (!destino) return;

        destino.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

    /* =================================================
       1. BOTÓN ABRIR INVITACIÓN
    ================================================= */

   const botonAbrir =
    document.getElementById("botonAbrir") ||
    document.querySelector(".boton-principal");

    const invitacion =
    document.getElementById("invitacion") ||
    document.querySelector(".hoja-2");

    if (botonAbrir && invitacion) {
    botonAbrir.addEventListener("click", () => {

        // Reproducir música
        const musica = document.getElementById("musicaFondo");

        if (musica) {
            musica.volume = 0.25;

            musica.play().catch(error => {
                console.log("No fue posible reproducir la música:", error);
            });
        }

        // Ir a la invitación
        invitacion.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });
}



    /* =================================================
       2. CREAR PÉTALOS
    ================================================= */

    const contenedorPetalos = document.getElementById("petalos");

    function crearPetalos(cantidad = 25) {
        if (!contenedorPetalos) return;

        contenedorPetalos.innerHTML = "";

        for (let i = 0; i < cantidad; i++) {
            const petalo = document.createElement("span");

            petalo.classList.add("petalo");

            const posicion = Math.random() * 100;
            const tamano = 10 + Math.random() * 18;
            const duracion = 8 + Math.random() * 8;
            const retraso = Math.random() * -15;
            const balanceo = 2 + Math.random() * 4;
            const opacidad = 0.45 + Math.random() * 0.45;
            const desenfoque = Math.random() > 0.75 ? "1px" : "0px";

            petalo.style.left = `${posicion}%`;
            petalo.style.setProperty("--tamano", `${tamano}px`);
            petalo.style.setProperty("--duracion", `${duracion}s`);
            petalo.style.setProperty("--retraso", `${retraso}s`);
            petalo.style.setProperty("--balanceo", `${balanceo}s`);
            petalo.style.setProperty("--opacidad", opacidad);
            petalo.style.setProperty("--desenfoque", desenfoque);

            contenedorPetalos.appendChild(petalo);
        }
    }

    crearPetalos();


    /* =================================================
       3. CREAR DESTELLOS DORADOS
    ================================================= */

    const contenedorDestellos = document.getElementById("destellos");

    function crearDestellos(cantidad = 28) {
        if (!contenedorDestellos) return;

        contenedorDestellos.innerHTML = "";

        for (let i = 0; i < cantidad; i++) {
            const destello = document.createElement("span");

            destello.classList.add("destello");

            const posicionX = 5 + Math.random() * 90;
            const posicionY = 5 + Math.random() * 90;
            const tamano = 2 + Math.random() * 4;
            const duracion = 3 + Math.random() * 4;
            const retraso = Math.random() * -8;

            destello.style.left = `${posicionX}%`;
            destello.style.top = `${posicionY}%`;

            destello.style.setProperty(
                "--tamano-destello",
                `${tamano}px`
            );

            destello.style.setProperty(
                "--duracion-destello",
                `${duracion}s`
            );

            destello.style.setProperty(
                "--retraso-destello",
                `${retraso}s`
            );

            contenedorDestellos.appendChild(destello);
        }
    }

    crearDestellos();


    /* =================================================
       4. CUENTA REGRESIVA
       Fecha: 26 de diciembre de 2026
    ================================================= */

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    const targetDate = new Date("2026-12-26T15:30:00");

    function updateCountdown() {
        const now = new Date();
        const difference = targetDate - now;

        if (difference <= 0) {
            if (daysElement) daysElement.textContent = "00";
            if (hoursElement) hoursElement.textContent = "00";
            if (minutesElement) minutesElement.textContent = "00";
            if (secondsElement) secondsElement.textContent = "00";

            return;
        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (difference % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
            (difference % (1000 * 60)) / 1000
        );

        if (daysElement) {
            daysElement.textContent = String(days).padStart(2, "0");
        }

        if (hoursElement) {
            hoursElement.textContent = String(hours).padStart(2, "0");
        }

        if (minutesElement) {
            minutesElement.textContent =
                String(minutes).padStart(2, "0");
        }

        if (secondsElement) {
            secondsElement.textContent =
                String(seconds).padStart(2, "0");
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);


    /* =================================================
       5. CONTROL DE MÚSICA
    ================================================= */

    const botonMusica =
    document.getElementById("botonMusica") ||
    document.querySelector(".boton-musica");

    const musica =
        document.getElementById("musica") ||
        document.querySelector("audio");

    if (botonMusica && musica) {
        botonMusica.addEventListener("click", async () => {
            try {
                if (musica.paused) {
                    await musica.play();

                    botonMusica.classList.add("reproduciendo");
                    botonMusica.setAttribute(
                        "aria-label",
                        "Pausar música"
                    );
                } else {
                    musica.pause();

                    botonMusica.classList.remove("reproduciendo");
                    botonMusica.setAttribute(
                        "aria-label",
                        "Reproducir música"
                    );
                }
            } catch (error) {
                console.log(
                    "La música todavía no está disponible:",
                    error
                );
            }
        });
    }


    /* =================================================
       6. REGENERAR EFECTOS AL CAMBIAR EL TAMAÑO
    ================================================= */

    let temporizadorRedimension;

    window.addEventListener("resize", () => {
        clearTimeout(temporizadorRedimension);

        temporizadorRedimension = setTimeout(() => {
            const esCelular = window.innerWidth <= 600;

            crearPetalos(esCelular ? 14 : 25);
            crearDestellos(esCelular ? 16 : 28);
        }, 300);
    });

});