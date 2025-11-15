// Definición del plan de entrenamiento (4 semanas, 3 días de carrera por semana)
const PLAN_ENTRENAMIENTO = [
    // Semana 1
    { semana: 1, dia: 1, rutina: "Correr 60 seg, Caminar 90 seg. Repetir 8 veces." },
    { semana: 1, dia: 2, rutina: "Descanso o Caminata ligera." },
    { semana: 1, dia: 3, rutina: "Correr 60 seg, Caminar 90 seg. Repetir 8 veces." },
    { semana: 1, dia: 4, rutina: "Descanso o estiramiento." },
    { semana: 1, dia: 5, rutina: "Correr 60 seg, Caminar 90 seg. Repetir 8 veces." },
    { semana: 1, dia: 6, rutina: "Descanso." },
    { semana: 1, dia: 7, rutina: "Descanso." },

    // Semana 2
    { semana: 2, dia: 1, rutina: "Correr 90 seg, Caminar 2 min. Repetir 6 veces." },
    { semana: 2, dia: 2, rutina: "Descanso o Caminata ligera." },
    { semana: 2, dia: 3, rutina: "Correr 90 seg, Caminar 2 min. Repetir 6 veces." },
    { semana: 2, dia: 4, rutina: "Descanso o estiramiento." },
    { semana: 2, dia: 5, rutina: "Correr 90 seg, Caminar 2 min. Repetir 6 veces." },
    // Puedes añadir más semanas aquí si quieres expandir el plan
];

// Nombre de la clave donde guardaremos el progreso en el navegador
const STORAGE_KEY = 'runningAppProgress';

// Función para obtener el progreso guardado
function obtenerProgreso() {
    const progresoGuardado = localStorage.getItem(STORAGE_KEY);
    return progresoGuardado ? JSON.parse(progresoGuardado) : {};
}

// Función para guardar el progreso
function guardarProgreso(progreso) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progreso));
}

// Función que se llama cuando el usuario marca/desmarca un día
function actualizarProgreso(diaIndex, isChecked) {
    const progreso = obtenerProgreso();
    progreso[diaIndex] = isChecked;
    guardarProgreso(progreso);

    // Actualiza el estilo
    const dayElement = document.getElementById(`day-${diaIndex}`);
    if (isChecked) {
        dayElement.classList.add('completado');
    } else {
        dayElement.classList.remove('completado');
    }
}

// Función principal para dibujar el plan en el HTML
function renderizarPlan() {
    const container = document.getElementById('plan-entrenamiento-container');
    container.innerHTML = ''; 
    const progresoActual = obtenerProgreso();

    // Recorre cada elemento del plan
    PLAN_ENTRENAMIENTO.forEach((item, index) => {
        const diaIndex = index + 1; 
        const isCompleted = progresoActual[diaIndex] || false; 

        // Crea el elemento DIV para el día
        const diaDiv = document.createElement('div');
        diaDiv.id = `day-${diaIndex}`;
        diaDiv.className = `dia-entrenamiento ${isCompleted ? 'completado' : ''}`;

        // Crea el contenido HTML
        diaDiv.innerHTML = `
            <div class="info-dia">
                <h3>Semana ${item.semana} - Día ${item.dia}</h3>
                <p>${item.rutina}</p>
            </div>
            <input 
                type="checkbox" 
                id="check-${diaIndex}" 
                ${isCompleted ? 'checked' : ''}
                onchange="actualizarProgreso(${diaIndex}, this.checked)"
            >
        `;

        container.appendChild(diaDiv);
    });
}

// Inicializa la aplicación al cargar la página
window.onload = renderizarPlan;