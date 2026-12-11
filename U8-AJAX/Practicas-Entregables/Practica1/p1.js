// API que nos proporciona usuarios random de prueba
const API = 'https://randomuser.me/api/';

async function mostrarUsuario() {
    try {
        const response = await fetch(API);

        if (response.ok) {
            const data = await response.json();
            let usuario = data.results[0];
            
            // Obtenemos los elementos para rellenarlos
            let nombreCompleto = document.getElementById("nombre");
            let email = document.getElementById("email");
            let direccion = document.getElementById("direccion");
            let estado = document.getElementById("estado");
            let foto = document.getElementById("foto");

            // Rellenamos los elementos con la informacion del usuario aleatorio
            nombreCompleto.textContent = usuario.name.first + " " + usuario.name.last;
            email.textContent = "Email: " + usuario.email;
            direccion.textContent = usuario.location.street.name + ", " + usuario.location.street.number;
            estado.textContent = usuario.location.state;

            // Creamos la imagen, le asignamos la url y lo introducimos en el elemento foto
            let imagen = document.createElement("img");
            imagen.src = usuario.picture.large;
            foto.appendChild(imagen);
        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    } catch (error) {
        console.error('Error en la petición', error);
    }
}

mostrarUsuario();