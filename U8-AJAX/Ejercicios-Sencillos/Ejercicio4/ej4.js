const API = 'https://reqres.in/api/users';

// Usuario de prueba
const usuario = {
    name: 'Juan',
    job: 'Desarrollador web'
};

//API de prueba,los datos no se guardan realmente pero obtienes una respuesta simulada
fetch(API, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(usuario)
})
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    })
    .then(data => {
        console.log('Respuesta del servidor:', data);
    })
    .catch(error => {
        console.error('Error en la petición:', error);
    });