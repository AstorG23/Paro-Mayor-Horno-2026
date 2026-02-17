// CONFIGURACIÓN: Pon aquí la fecha de inicio del paro
const fechaObjetivo = new Date("Jul 01, 2026 08:00:00").getTime();

const timer = setInterval(function() {
    const ahora = new Date().getTime();
    const diff = fechaObjetivo - ahora;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = d;
    document.getElementById("hours").innerHTML = h;
    document.getElementById("minutes").innerHTML = m;
    document.getElementById("seconds").innerHTML = s;

    if (diff < 0) {
        clearInterval(timer);
        document.querySelector(".main-content h2").innerHTML = "EL PARO HA INICIADO";
    }
}, 1000);