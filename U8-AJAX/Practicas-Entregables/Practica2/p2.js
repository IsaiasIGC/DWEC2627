// Obtenemos los elementos
let estado = document.getElementById("estado");
let btnBuscar = document.getElementById("btnBuscar");
let id = document.getElementById("id");
let titulo = document.getElementById("titulo");
let precio = document.getElementById("precio");
let respuesta = document.getElementById("respuesta");

// Función que obtiene el producto mediante GET
async function obtenerProducto() {
    // Limpiamos los resultados anteriores antes de obtener un nuevo producto
    id.textContent = "";
    titulo.textContent = "";
    precio.textContent = "";
    respuesta.textContent = "";
    estado.textContent = "";

    try {
        // Recuperamos el id que introduce el usuario
        let idProducto = document.getElementById("idProducto");
        
        // Hacemos la petición GET con el id que pone el usuario
        const response = await fetch(`https://dummyjson.com/products/${idProducto.value}`);

        if (response.ok) {
            const data = await response.json();

            // Rellenamos los elementos
            id.textContent = "ID: " + data.id;
            titulo.textContent = "Título: " + data.title;
            precio.textContent = "Precio: " + data.price;

            estado.textContent = response.status;

            // Guardamos los datos que obtenemos en un objeto
            let producto = {
                id: data.id,
                title: data.title,
                price: data.price
            }

            // Realizamos la llamada a la petición POST
            await enviarProducto(producto);
        } else {
            throw new Error(`Error HTTP: ${response.status}`);
        }
    } catch (error) {
        estado.textContent = error.message;
        console.error('Error:', error);
    }
}

// Función que envía el producto mediante POST
async function enviarProducto(producto) {
    try {
        const response = await fetch('https://httpbin.org/post', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(producto)
        });

        if (response.ok) {
            const data = await response.json();

            // Rellenamos los elementos con el titulo del producto y el estado de la operación
            respuesta.textContent = data.json.title;
            estado.textContent = response.status;
        } else {
            throw new Error(`Error HTTP: ${response.status}`);
        }
    } catch (error) {
        estado.textContent = error.message;
        console.error('Error:', error);
    }
}

// Añadimos el listener al buton
btnBuscar.addEventListener("click", obtenerProducto);