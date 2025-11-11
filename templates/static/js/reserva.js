// reserva.js

document.addEventListener('DOMContentLoaded', () => {
    const fechaInput = document.getElementById('fecha');
    const horaInicioSelect = document.getElementById('hora_inicio');
    const duracionSelect = document.getElementById('duracion');
    const costoTotalDisplay = document.getElementById('costoTotal');
    const btnReservar = document.getElementById('btnReservar');
    
    // OBTENER EL PRECIO DE LA CANCHA (SIMULADO: EN UN PROYECTO REAL ESTO VIENE DEL HTML O DJANGO)
    const precioPorHora = 23000; 

    // --- FUNCIONES DE LÓGICA DE RESERVA ---

    /**
     * Simula la verificación de disponibilidad para una fecha específica.
     * En un proyecto real, esto haría un FETCH a un endpoint del backend (e.g., /api/canchas/1/disponibilidad?fecha=...)
     */
    function verificarDisponibilidad(fecha) {
        console.log(`Verificando disponibilidad para: ${fecha}`);
        // Simulamos horarios disponibles (ej. de 17:00 a 22:00)
        const horariosDisponibles = ['17:00', '18:00', '19:00', '20:00', '21:00'];
        
        // Limpiamos y llenamos el selector de horas
        horaInicioSelect.innerHTML = '<option value="">Seleccione una hora disponible</option>';
        horariosDisponibles.forEach(hora => {
            const option = document.createElement('option');
            option.value = hora;
            option.textContent = hora;
            horaInicioSelect.appendChild(option);
        });
        
        // Habilitamos el selector de hora y duración
        horaInicioSelect.disabled = false;
        duracionSelect.disabled = false;
        btnReservar.disabled = true; // Deshabilitamos hasta que se seleccione hora
    }

    /**
     * Calcula y muestra el costo total basado en la duración seleccionada.
     */
    function actualizarCosto() {
        const duracion = parseFloat(duracionSelect.value);
        if (isNaN(duracion) || !horaInicioSelect.value) {
            costoTotalDisplay.textContent = '$0';
            btnReservar.disabled = true;
            return;
        }

        const costo = precioPorHora * duracion;
        costoTotalDisplay.textContent = `$${costo.toLocaleString('es-CL')}`;
        btnReservar.disabled = false;
    }

    // --- EVENT LISTENERS (INTERACCIÓN) ---

    // 1. Cuando la fecha cambia, verificamos disponibilidad
    fechaInput.addEventListener('change', (e) => {
        if (e.target.value) {
            verificarDisponibilidad(e.target.value);
        }
        actualizarCosto();
    });

    // 2. Cuando la hora de inicio o la duración cambian, actualizamos el costo
    horaInicioSelect.addEventListener('change', actualizarCosto);
    duracionSelect.addEventListener('change', actualizarCosto);

    // 3. Manejar el envío del formulario (aquí se conecta con el backend)
    document.getElementById('formReserva').addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Datos a enviar al backend para el POST de Reserva
        const datosReserva = {
            fecha: fechaInput.value,
            hora_inicio: horaInicioSelect.value,
            duracion: duracionSelect.value,
            // 'cancha_id' debe obtenerse del contexto de Django (no disponible en JS puro)
            cancha_id: 1, // SIMULADO
            csrfmiddlewaretoken: document.querySelector('[name=csrfmiddlewaretoken]').value
        };

        console.log('Datos listos para enviar:', datosReserva);
        alert('Reserva solicitada. El backend procesará el pago y guardará los datos.');

        // En un proyecto real:
        // fetch('/api/reservas', { method: 'POST', body: JSON.stringify(datosReserva), ... });
    });
});