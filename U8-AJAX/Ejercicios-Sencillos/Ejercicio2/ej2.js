const API = 'https://reqres.in/api/users?page=1';

async function cargarUsuarios() {
    try {
        const response = await fetch(API);

        if (response.ok) {
            const data = await response.json();

            // Recuperamos la lista de usuarios
            let usuarios = data["data"];

            // Creamos el elemento ul
            let lista = document.createElement("ul");

            // Creamos un li para cada usuario
            for (const usuario of usuarios) {
                let liUsuario = document.createElement("li");

                liUsuario.textContent = `${usuario["first_name"]} - ${usuario["email"]}`;

                lista.appendChild(liUsuario);
            }

            // Insertamos la lista en el section resultado
            document.getElementById("resultado").appendChild(lista);

        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

    } catch (error) {
        console.error('Error en la petición:', error);
    }
}

cargarUsuarios();