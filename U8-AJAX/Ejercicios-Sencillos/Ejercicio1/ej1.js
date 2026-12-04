const API = 'https://reqres.in/api/users?page=1';

// Recuperamos los datos mediante una peticion GET y lo mostramos por consola
fetch(API)
    .then((response) => response.json())
    .then((data) => console.log(data));