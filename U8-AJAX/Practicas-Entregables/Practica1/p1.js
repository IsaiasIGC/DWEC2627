// API que nos proporciona usuarios random de prueba
const API = 'https://randomuser.me/api/';

async function mostrarUsuario() {
    try {
        const response = await fetch(API);

        if (response.ok) {
            const data = await response.json();

            
        }
    } catch (error) {
        
    }
}