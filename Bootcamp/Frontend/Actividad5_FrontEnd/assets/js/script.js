// script.js
// Este archivo contiene la lógica para el botón "Ir arriba".
// Cuando el usuario hace clic en el botón, la página se desplaza suavemente hacia
// la parte superior.

// Esperamos a que el DOM cargue para asegurarnos de que el botón exista.
document.addEventListener('DOMContentLoaded', function () {
    const botonIrArriba = document.getElementById('ir-arriba');

    if (!botonIrArriba) {
        // Si no existe el botón, simplemente no hacemos nada.
        return;
    }

    botonIrArriba.addEventListener('click', function (evento) {
        evento.preventDefault(); // Previene cualquier comportamiento por defecto del enlace

        // Usamos scrollTo con la opción "behavior: 'smooth'" para un viaje suave.
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
