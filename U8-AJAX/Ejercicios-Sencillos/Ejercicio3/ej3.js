// Url incorrecta para la comprobación del manejo de errores
const API = 'https://reqres.in/api-hola-mundo/users?page=1/';

fetch(API)
    .then((response) => {
        if (response.ok) {
            return response.json();
        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    })
    .then((data) => {
        // Recuperamos la lista de usuarios
        let usuarios = data["data"];

        // Creamos el elemento ul
        let lista = document.createElement("ul");
        
        // Creamos el elemeto li para cada usuario y añadimos la info
        for (const usuario of usuarios) {
            let liUsuario = document.createElement("li");

            liUsuario.textContent = "Usuario: " + usuario["first_name"] + " - Email: " +  usuario["email"]

            // Insertamos el elemento li en ul
            lista.appendChild(liUsuario);
        }

        // Insertamos la lista en el elemento section resultado
        document.getElementById("resultado").appendChild(lista);
    })
    .catch((error) => {
        // Creamos un elemento p para mostrar el error y lo añadimos al elemento resultado
        let mensajeError = document.createElement("p");
        mensajeError.textContent = "Error al cargar los datos";

        document.getElementById("resultado").appendChild(mensajeError);

        // Mostramos el error más específico en la consola
        console.error('Error en la petición:', error);
    });