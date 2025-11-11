// home.js

/**
 * Función que simula la obtención de datos de canchas desde el API Backend.
 * En un proyecto real, esta función usaría 'fetch()' para comunicarse con el endpoint /api/canchas.
 */
function fetchCanchas() {
    // Simulamos datos de canchas (estos vendrían del views.py de Django o de una llamada API)
    const canchasData = [
        {
            id: 1,
            nombre: "Cancha de Fútbol 7 | Talca",
            ubicacion: "Talca",
            precio: 23000,
            tipo: "Fútbol 7",
            rating: 4,
            imagen: "/static/img/cancha1.jpg" // Usamos la ruta estática de Django
        },
        {
            id: 2,
            nombre: "Cancha de Fútbol 11 | San Clemente",
            ubicacion: "San Clemente",
            precio: 29000,
            tipo: "Fútbol 11",
            rating: 5,
            imagen: "/static/img/cancha2.jpg"
        },
        {
            id: 3,
            nombre: "Mini-Cancha sintética | Maule",
            ubicacion: "Maule",
            precio: 18000,
            tipo: "Fútbol 5",
            rating: 4,
            imagen: "/static/img/cancha3.jpg" // Asegúrate de tener esta imagen
        }
    ];

    renderCanchas(canchasData);
}

/**
 * Función que genera el HTML de una tarjeta de cancha (CanchaCard).
 */
function createCanchaCard(cancha) {
    // Generar estrellas de rating
    const stars = '⭐'.repeat(cancha.rating);

    return `
        <div class="cancha-card">
            <img src="${cancha.imagen}" alt="${cancha.nombre}">
            <div class="cancha-info">
                <h4>${cancha.nombre}</h4>
                <p class="rating">${stars}</p>
                <div class="cancha-details">
                    <span class="price">$${cancha.precio.toLocaleString('es-CL')} / Hr</span>
                    <a href="/reservar/${cancha.id}" class="btn-reserve">Reservar</a>
                </div>
            </div>
        </div>
    `;
}

/**
 * Función para renderizar (dibujar) las canchas en la interfaz.
 */
function renderCanchas(canchas) {
    const listContainer = document.querySelector('.cancha-list');
    
    // Si el contenedor existe, limpiamos el contenido previo
    if (listContainer) {
        listContainer.innerHTML = ''; // Limpiamos el contenido estático
        
        // Actualizamos el título con la cantidad real de canchas
        const titleElement = listContainer.querySelector('h2');
        if (titleElement) {
             titleElement.textContent = `Canchas Disponibles (${canchas.length})`;
        } else {
             // Si el h2 no existe, lo creamos
             listContainer.innerHTML = `<h2>Canchas Disponibles (${canchas.length})</h2>` + listContainer.innerHTML;
        }

        // Agregamos cada tarjeta al contenedor
        canchas.forEach(cancha => {
            const cardHtml = createCanchaCard(cancha);
            listContainer.innerHTML += cardHtml;
        });
    }
}

/**
 * Inicializa la lógica cuando la página ha cargado.
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Cargar las canchas al inicio
    fetchCanchas();

    // 2. Añadir lógica de filtros (Ejemplo simple)
    const btnFilter = document.querySelector('.btn-filter');
    if (btnFilter) {
        btnFilter.addEventListener('click', () => {
            alert('Filtros aplicados. En un proyecto real, aquí se recargarían los datos del API.');
            // Aquí se llamaría a fetchCanchas() con los parámetros de filtro.
        });
    }
});