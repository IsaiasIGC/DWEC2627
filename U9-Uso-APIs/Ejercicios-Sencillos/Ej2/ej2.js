let video = document.getElementById("video");
let velocidad = document.getElementById("velocidad");

// Método que cambia la velocidad de reproducción según el valor del elemento velocidad
function cambiarVelocidad() {
    video.playbackRate = velocidad.value;
}

// Listener que cambiar la velocidad cuando cambia el valor del desplegable
velocidad.addEventListener('change', cambiarVelocidad);