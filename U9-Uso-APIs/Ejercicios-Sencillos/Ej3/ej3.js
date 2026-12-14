// Método que muestra una notificacion si da permiso el usuario
function mostrarNotificacion() {
    let permiso = Notification.permission;

    if (permiso == 'default') {
        // Solicita permiso si no lo ha pedido y muestra la noticación
        Notification.requestPermission()
            .then((resp) => {
                if (resp == 'granted') {
                    return new Notification('¡Hola!', {
                        body: 'Bienvenido/a',
                        icon: 'img/welcome.png'
                    });
                } else {
                    console.log("Permiso denegado");
                }
            });
    } else if (permiso == 'granted') {
        // Si tiene permisos muestra la notificación
        return new Notification('¡Hola!', {
            body: 'Bienvenido/a',
            icon: 'img/welcome.png'
        });
    } else {
        // Si no tiene permisos mostramos un mensaje en consola
        console.log('Permiso denegado');
    }
}

// Añadimos un evento al boton cuando se pulsa
document.getElementById("btnNotificar").addEventListener('click', mostrarNotificacion);