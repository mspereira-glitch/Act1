// --- DEFINICIÓN DE PREGUNTAS (ESTRUCTURA SECUENCIAL) ---
const preguntasCiudadanas = [
    {
        pregunta: "¿Cuál es el principal objetivo de las Competencias Ciudadanas?",
        opciones: [
            "A. Aprender la historia política del país.",
            "B. Desarrollar la capacidad de actuar constructivamente en una sociedad democrática.",
            "C. Memorizar los artículos de la Constitución Nacional."
        ],
        respuestaCorrecta: "B. Desarrollar la capacidad de actuar constructivamente en una sociedad democrática."
    },
    {
        pregunta: "Si en tu grupo de trabajo un compañero tiene una opinión muy diferente, ¿cuál es la mejor acción ciudadana?",
        opciones: [
            "A. Ignorarlo y seguir con tu idea.",
            "B. Descalificar su opinión argumentando que está equivocado.",
            "C. Escucharlo atentamente, buscar un punto en común y negociar una solución."
        ],
        respuestaCorrecta: "C. Escucharlo atentamente, buscar un punto en común y negociar una solución."
    },
    {
        pregunta: "¿Qué mecanismo de participación ciudadana permite a los ciudadanos derogar o aprobar un proyecto de ley?",
        opciones: [
            "A. El Cabildo Abierto.",
            "B. La Acción de Tutela.",
            "C. El Referendo."
        ],
        respuestaCorrecta: "C. El Referendo."
    },
    {
        pregunta: "La 'empatía' (ponerse en el lugar del otro) se relaciona principalmente con la competencia de...",
        opciones: [
            "A. Conocimiento.",
            "B. Participación.",
            "C. Convivencia y Paz."
        ],
        respuestaCorrecta: "C. Convivencia y Paz."
    },
    {
        pregunta: "¿Qué promueve la Pluralidad y Valoración de las Diferencias?",
        opciones: [
            "A. Que todos piensen exactamente igual.",
            "B. Reconocer y respetar la diversidad cultural, étnica y de género.",
            "C. Exigir que las minorías adopten la cultura dominante."
        ],
        respuestaCorrecta: "B. Reconocer y respetar la diversidad cultural, étnica y de género."
    },
    {
        pregunta: "¿Cuál es el límite ético fundamental de la Libertad de Expresión?",
        opciones: [
            "A. Decir solo lo que la autoridad permite.",
            "B. El respeto a los derechos y la honra de los demás.",
            "C. Solo poder hablar de temas de interés común."
        ],
        respuestaCorrecta: "B. El respeto a los derechos y la honra de los demás."
    },
    {
        pregunta: "¿Cuál es el mecanismo judicial diseñado para proteger un derecho fundamental de forma inmediata?",
        opciones: [
            "A. El Recurso de Reposición.",
            "B. La Acción Popular.",
            "C. La Acción de Tutela."
        ],
        respuestaCorrecta: "C. La Acción de Tutela."
    },
    {
        pregunta: "La noción de Justicia se relaciona directamente con:",
        opciones: [
            "A. La defensa de los intereses personales.",
            "B. Respetar los derechos de todos y cumplir las leyes sin excepción.",
            "C. El voto secreto y obligatorio."
        ],
        respuestaCorrecta: "B. Respetar los derechos de todos y cumplir las leyes sin excepción."
    },
    {
        pregunta: "¿Cuál de las siguientes es una forma de Deber Ciudadano?",
        opciones: [
            "A. Criticar al gobierno sin argumentos.",
            "B. Respetar y obedecer a las autoridades legítimamente constituidas.",
            "C. No participar en procesos electorales."
        ],
        respuestaCorrecta: "B. Respetar y obedecer a las autoridades legítimamente constituidas."
    },
    {
        pregunta: "Para promover un ambiente de Paz en el aula, la herramienta más efectiva es:",
        opciones: [
            "A. Ignorar los conflictos.",
            "B. Imponer sanciones drásticas sin diálogo.",
            "C. Usar el diálogo y la negociación no violenta para resolver diferencias."
        ],
        respuestaCorrecta: "C. Usar el diálogo y la negociación no violenta para resolver diferencias."
    }
];

// --- FUNCIONES DEL TEST ---

// Función que genera el contenido HTML del test (Estructura Cíclica)
function iniciarTest() {
    const testForm = document.getElementById('test-form');
    let htmlContent = '';

    preguntasCiudadanas.forEach((item, index) => {
        htmlContent += `
            <div class="question-box">
                <p><strong>${index + 1}. ${item.pregunta}</strong></p>
        `;
        
        item.opciones.forEach((opcion, opIndex) => {
            const id = `q${index}_o${opIndex}`;
            const name = `pregunta${index}`;
            
            htmlContent += `
                <label for="${id}">
                    <input type="radio" id="${id}" name="${name}" value="${opcion}">
                    ${opcion}
                </label>
            `;
        });

        htmlContent += `</div>`;
    });

    testForm.innerHTML = htmlContent;
}

// Función principal para calificar el test (Estructura Cíclica y Condicional)
function calificarTest() {
    let respuestasCorrectas = 0;
    const totalPreguntas = preguntasCiudadanas.length;
    const resultadoDiv = document.getElementById('resultado');

    // CÍCLICA: Revisa las respuestas del usuario
    for (let i = 0; i < totalPreguntas; i++) {
        const nombrePregunta = `pregunta${i}`;
        const respuestaSeleccionada = document.querySelector(`input[name="${nombrePregunta}"]:checked`);
        
        // CONDICIONAL: Verifica si la respuesta es correcta
        if (respuestaSeleccionada && respuestaSeleccionada.value === preguntasCiudadanas[i].respuestaCorrecta) {
            respuestasCorrectas++;
        }
    }

    // SECUENCIAL: Cálculo
    const porcentaje = (respuestasCorrectas / totalPreguntas) * 100;
    const porcentajeFormateado = porcentaje.toFixed(0);

    // CONDICIONAL: Asignación de retroalimentación
    let retroalimentacion = '';
    let claseResultado = '';

    if (porcentaje >= 80) {
        retroalimentacion = '¡Nivel sobresaliente! Dominas los principios de Convivencia, Participación y Pluralidad. ¡Excelente trabajo!';
        claseResultado = 'alta';
    } else if (porcentaje >= 50) {
        retroalimentacion = 'Nivel aceptable. Tienes una buena base, pero es recomendable reforzar temas de mecanismos de participación y manejo de conflictos.';
        claseResultado = 'media';
    } else {
        retroalimentacion = 'Nivel inicial. Es fundamental que profundices en tus derechos y deberes ciudadanos para una participación activa y constructiva.';
        claseResultado = 'baja';
    }
    
    // Deshabilita el botón principal
    document.getElementById('btnCalificar').disabled = true;

    // SECUENCIAL: Muestra los resultados con el botón de reiniciar
    resultadoDiv.className = `resultado ${claseResultado}`;
    resultadoDiv.innerHTML = `
        <h2>Resultados Obtenidos</h2>
        <p>Aciertos: <strong>${respuestasCorrectas} de ${totalPreguntas}</strong></p>
        <p>Porcentaje Obtenido: <strong>${porcentajeFormateado}%</strong></p>
        <hr>
        <h3>Retroalimentación:</h3>
        <p>${retroalimentacion}</p>
        <button class="btn-principal" onclick="reiniciarTest()" style="background-color: #007bff; margin-top: 10px;">Volver a realizar el Test</button>
    `;
}

// Función para reiniciar el test
function reiniciarTest() {
    // Limpia el formulario, el área de resultados y habilita el botón principal.
    document.getElementById('test-form').reset();
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('btnCalificar').disabled = false;
    
    iniciarTest(); 
}

// Inicializa el test al cargar el script
iniciarTest();