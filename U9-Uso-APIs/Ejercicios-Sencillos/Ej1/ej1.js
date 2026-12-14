let fondo = document.getElementById("fondo");

navigator.geolocation.getCurrentPosition((pos) => {
    let ubi = document.getElementById("estado");

    // Obtenemos la latitud y longitud
    let lat = pos.coords.latitude;
    let long = pos.coords.longitude;

    // Llamamos al método que cambia el fondo segun la latitud
    cambiarFondoSegunPos(lat);

    ubi.textContent = `Latitud: ${lat}, ` +
                      `Longitud: ${long} `;
});

// Cambiar el fondo segun la posicion en la que se encuentra
function cambiarFondoSegunPos(lat) {
    if (lat > 0) {
        fondo.style.backgroundColor = "#0000FF";
    } else if (lat < 0) {
        fondo.style.backgroundColor = "#008000";
    } else {
        fondo.style.backgroundColor = "#FFFF00";
    }
}