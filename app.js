// ========================
// DATOS DE LAS ENCUESTAS
// ========================

const encuestas = [
    {
        titulo: "Bienestar en la Institución",
        preguntas: [
            { texto: "¿Te sientes bien estudiando en la Institución Educativa Dinamarca?", tipo: "radio", opciones: ["Sí, mucho", "Sí, en parte", "No mucho", "Para nada"] },
            { texto: "¿Cómo describirías el ambiente escolar?", tipo: "radio", opciones: ["Muy agradable", "Normal", "Tenso a veces", "Desagradable"] },
            { texto: "¿Te sientes seguro(a) en la institución?", tipo: "radio", opciones: ["Siempre", "A veces", "Rara vez", "Nunca"] },
            { texto: "¿Recomendarías el colegio a otros estudiantes?", tipo: "radio", opciones: ["Sí", "No", "No estoy seguro(a)"] },
            { texto: "¿Qué mejorarías para sentirte mejor aquí?", tipo: "text" },
            { texto: "¿Te sientes escuchado(a) por los docentes?", tipo: "radio", opciones: ["Sí", "A veces", "No"] },
            { texto: "¿Participas en actividades extracurriculares?", tipo: "radio", opciones: ["Sí, muchas", "Algunas", "Ninguna"] },
            { texto: "¿Cómo calificarías la limpieza del colegio?", tipo: "radio", opciones: ["Excelente", "Buena", "Regular", "Mala"] },
            { texto: "¿Te gustaría que hubiera más actividades recreativas?", tipo: "radio", opciones: ["Sí", "No", "Me es indiferente"] },
            { texto: "¿Algún comentario adicional sobre tu bienestar?", tipo: "text" },
        ]
    },
    {
        titulo: "Relación con los Profesores",
        preguntas: [
            { texto: "¿Cómo te tratan los profesores?", tipo: "radio", opciones: ["Muy bien", "Bien", "Regular", "Mal"] },
            { texto: "¿Tus profesores explican claramente los temas?", tipo: "radio", opciones: ["Siempre", "Casi siempre", "A veces", "Nunca"] },
            { texto: "¿Tienes confianza para preguntar tus dudas?", tipo: "radio", opciones: ["Sí", "A veces", "No"] },
            { texto: "¿Los profesores te motivan a aprender?", tipo: "radio", opciones: ["Mucho", "Un poco", "Poco", "Nada"] },
            { texto: "¿Crees que los profesores te escuchan?", tipo: "radio", opciones: ["Sí", "A veces", "No"] },
            { texto: "¿Has tenido algún conflicto con un profesor?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Cómo se resolvió (o resolvería) ese conflicto?", tipo: "text" },
            { texto: "¿Qué cualidad admiras más en tus profesores?", tipo: "text" },
            { texto: "¿Te gustaría que los profesores cambiaran algo?", tipo: "text" },
            { texto: "¿Algún mensaje para tus profesores?", tipo: "text" }
        ]
    },
    {
        titulo: "Ambiente Escolar",
        preguntas: [
            { texto: "¿Te sientes cómodo(a) con tus compañeros?", tipo: "radio", opciones: ["Sí, mucho", "Sí, regular", "No mucho", "Nada"] },
            { texto: "¿Te sientes respetado(a) por tus compañeros?", tipo: "radio", opciones: ["Siempre", "A veces", "Rara vez", "Nunca"] },
            { texto: "¿Has presenciado casos de bullying?", tipo: "radio", opciones: ["Nunca", "Algunas veces", "Muchas veces", "Prefiero no responder"] },
            { texto: "¿Has recibido apoyo de tus amigos en el colegio?", tipo: "radio", opciones: ["Sí", "A veces", "No"] },
            { texto: "¿Qué actividades grupales te gustan más?", tipo: "text" },
            { texto: "¿Te gustaría proponer alguna actividad para mejorar la convivencia?", tipo: "text" },
            { texto: "¿Te sientes incluido(a) en las actividades escolares?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Cómo calificarías la convivencia general?", tipo: "radio", opciones: ["Excelente", "Buena", "Regular", "Mala"] },
            { texto: "¿Qué cambiarías para mejorar el ambiente?", tipo: "text" },
            { texto: "¿Mensaje para mejorar la convivencia?", tipo: "text" }
        ]
    },
    {
        titulo: "Participación Estudiantil",
        preguntas: [
            { texto: "¿Participas en los comités estudiantiles?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Te gustaría ser representante estudiantil?", tipo: "radio", opciones: ["Sí", "No", "No lo sé"] },
            { texto: "¿Consideras que tu voz es escuchada en la institución?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Qué propuestas harías para mejorar el colegio?", tipo: "text" },
            { texto: "¿Te gustaría más espacios de participación?", tipo: "radio", opciones: ["Sí", "No", "Me da igual"] },
            { texto: "¿Algún proyecto que te gustaría proponer?", tipo: "text" },
            { texto: "¿Te han invitado a participar en actividades fuera del aula?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué actividades te gustaría que hubiera?", tipo: "text" },
            { texto: "¿Crees que las decisiones estudiantiles se tienen en cuenta?", tipo: "radio", opciones: ["Siempre", "A veces", "Nunca"] },
            { texto: "¿Cómo mejorarías la participación?", tipo: "text" }
        ]
    },
    {
        titulo: "Hábitos de Estudio",
        preguntas: [
            { texto: "¿Tienes un espacio adecuado para estudiar en casa?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Cuántas horas estudias fuera del colegio?", tipo: "radio", opciones: ["Menos de 1", "1-2", "2-3", "Más de 3"] },
            { texto: "¿Te organizas con horarios para estudiar?", tipo: "radio", opciones: ["Sí, siempre", "A veces", "No"] },
            { texto: "¿Qué materias te parecen más difíciles?", tipo: "text" },
            { texto: "¿Qué técnicas de estudio usas?", tipo: "text" },
            { texto: "¿Te gustaría recibir talleres para mejorar tus hábitos de estudio?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Tienes ayuda para las tareas en casa?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Con qué frecuencia estudias en grupo?", tipo: "radio", opciones: ["Nunca", "A veces", "Frecuentemente"] },
            { texto: "¿Sientes que aprovechas bien tu tiempo de estudio?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Qué mejorarías de tus hábitos de estudio?", tipo: "text" }
        ]
    },
    {
        titulo: "Salud y Bienestar",
        preguntas: [
            { texto: "¿Realizas actividad física regularmente?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Comes saludable en el colegio?", tipo: "radio", opciones: ["Siempre", "A veces", "Nunca"] },
            { texto: "¿Duermes bien por las noches?", tipo: "radio", opciones: ["Siempre", "A veces", "Nunca"] },
            { texto: "¿Participas en jornadas de salud escolar?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Te gustaría más actividades de bienestar?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Te sientes estresado por los estudios?", tipo: "radio", opciones: ["Sí", "A veces", "No"] },
            { texto: "¿Tienes a quién acudir si tienes problemas personales?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué te ayuda a sentirte bien en el colegio?", tipo: "text" },
            { texto: "¿Cómo mejorarías la salud en la escuela?", tipo: "text" },
            { texto: "¿Algún consejo para tus compañeros sobre bienestar?", tipo: "text" }
        ]
    },
    {
        titulo: "Ambientes Virtuales",
        preguntas: [
            { texto: "¿Tienes acceso a internet en casa?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Has usado plataformas virtuales para estudiar?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué plataforma te resulta más fácil?", tipo: "text" },
            { texto: "¿Te gustaría más clases virtuales?", tipo: "radio", opciones: ["Sí", "No", "Indiferente"] },
            { texto: "¿Te sientes acompañado en las clases virtuales?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Qué dificultad tienes con las tecnologías?", tipo: "text" },
            { texto: "¿Recibes ayuda cuando tienes problemas de conexión?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Has participado en foros o chats escolares?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Prefieres clases presenciales o virtuales?", tipo: "radio", opciones: ["Presenciales", "Virtuales", "Ambas"] },
            { texto: "¿Cómo mejorarías el aprendizaje virtual?", tipo: "text" }
        ]
    },
    {
        titulo: "Convivencia y Respeto",
        preguntas: [
            { texto: "¿Te sientes respetado(a) por la comunidad escolar?", tipo: "radio", opciones: ["Siempre", "A veces", "Nunca"] },
            { texto: "¿Has presenciado faltas de respeto?", tipo: "radio", opciones: ["Nunca", "A veces", "Frecuente"] },
            { texto: "¿Cómo actuarías frente a una falta de respeto?", tipo: "text" },
            { texto: "¿El colegio promueve valores de respeto?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Participas en campañas de respeto y tolerancia?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué valores destacarías en tu salón?", tipo: "text" },
            { texto: "¿Te gustaría que hubiera más talleres de convivencia?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué mejorarías en la convivencia escolar?", tipo: "text" },
            { texto: "¿Te sientes libre de expresar tus ideas?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Algún mensaje para tus compañeros?", tipo: "text" }
        ]
    },
    {
        titulo: "Espacios Físicos",
        preguntas: [
            { texto: "¿Cómo calificas las aulas del colegio?", tipo: "radio", opciones: ["Muy buenas", "Buenas", "Regulares", "Malas"] },
            { texto: "¿Están limpios los baños?", tipo: "radio", opciones: ["Siempre", "A veces", "Nunca"] },
            { texto: "¿Usas la biblioteca del colegio?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Qué espacio te gusta más?", tipo: "text" },
            { texto: "¿Te gustaría que hubiera más zonas verdes?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Cómo mejorarías los espacios físicos?", tipo: "text" },
            { texto: "¿Crees que faltan recursos en la institución?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué recursos agregarías?", tipo: "text" },
            { texto: "¿Te sientes cómodo en los espacios compartidos?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Alguna sugerencia para los espacios?", tipo: "text" }
        ]
    },
    {
        titulo: "Tecnología y Recursos",
        preguntas: [
            { texto: "¿Tienes acceso a computadores en el colegio?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Las salas de informática están en buen estado?", tipo: "radio", opciones: ["Sí", "No", "No sé"] },
            { texto: "¿Qué equipos tecnológicos usas en clase?", tipo: "text" },
            { texto: "¿Te gustaría más clases de tecnología?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Has participado en proyectos tecnológicos?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué recursos tecnológicos te gustaría tener?", tipo: "text" },
            { texto: "¿Crees que la tecnología ayuda a tu aprendizaje?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Te gustaría recibir talleres de robótica/código?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué mejorarías en la enseñanza tecnológica?", tipo: "text" },
            { texto: "¿Algún comentario sobre tecnología en el colegio?", tipo: "text" }
        ]
    },
    {
        titulo: "Recreación y Deportes",
        preguntas: [
            { texto: "¿Participas en actividades deportivas del colegio?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Qué deporte practicas?", tipo: "text" },
            { texto: "¿Te gustaría más torneos deportivos?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Cómo calificarías los espacios deportivos?", tipo: "radio", opciones: ["Muy buenos", "Buenos", "Regulares", "Malos"] },
            { texto: "¿Qué actividad recreativa te gustaría agregar?", tipo: "text" },
            { texto: "¿Te gustaría jornadas recreativas con otros cursos?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Has participado en eventos artísticos?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué actividad artística disfrutas más?", tipo: "text" },
            { texto: "¿Crees que la recreación es suficiente?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Cómo mejorarías la recreación?", tipo: "text" }
        ]
    },
    {
        titulo: "Familia y Apoyo",
        preguntas: [
            { texto: "¿Tu familia te apoya en tus estudios?", tipo: "radio", opciones: ["Siempre", "A veces", "Nunca"] },
            { texto: "¿Tus padres asisten a las reuniones escolares?", tipo: "radio", opciones: ["Siempre", "A veces", "Nunca"] },
            { texto: "¿Te ayudan en las tareas en casa?", tipo: "radio", opciones: ["Siempre", "A veces", "Nunca"] },
            { texto: "¿Cómo te sientes con el apoyo familiar?", tipo: "radio", opciones: ["Muy bien", "Bien", "Regular", "Mal"] },
            { texto: "¿Qué mejorarías en la comunicación con tu familia?", tipo: "text" },
            { texto: "¿Tu familia te acompaña en actividades escolares?", tipo: "radio", opciones: ["Siempre", "A veces", "Nunca"] },
            { texto: "¿Te gustaría que tu familia participe más en tu educación?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué mensaje le darías a tu familia?", tipo: "text" },
            { texto: "¿Crees que tu familia conoce tus logros escolares?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Algún comentario para tu familia?", tipo: "text" }
        ]
    },
    {
        titulo: "Proyectos y Creatividad",
        preguntas: [
            { texto: "¿Has participado en ferias o exposiciones escolares?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Te gusta realizar proyectos creativos?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Qué tipo de proyectos te gustaría presentar?", tipo: "text" },
            { texto: "¿Tus ideas han sido tenidas en cuenta en algún proyecto?", tipo: "radio", opciones: ["Sí", "No", "No sé"] },
            { texto: "¿Te gustaría más actividades de arte o ciencia?", tipo: "radio", opciones: ["Arte", "Ciencia", "Ambas", "Ninguna"] },
            { texto: "¿Qué te motiva a ser creativo(a)?", tipo: "text" },
            { texto: "¿Te gustaría participar en concursos escolares?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué te impide participar más?", tipo: "text" },
            { texto: "¿Cómo mejorarías las oportunidades creativas?", tipo: "text" },
            { texto: "¿Algún mensaje sobre creatividad escolar?", tipo: "text" }
        ]
    },
    {
        titulo: "Valores y Ética",
        preguntas: [
            { texto: "¿Crees que los valores son importantes en tu vida escolar?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Qué valor consideras más importante?", tipo: "text" },
            { texto: "¿Participas en campañas de valores?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Cómo practicas los valores en tu día a día?", tipo: "text" },
            { texto: "¿Qué valor te gustaría fortalecer?", tipo: "text" },
            { texto: "¿Cómo fomentarías el respeto en la institución?", tipo: "text" },
            { texto: "¿Crees que la ética es importante para el futuro?", tipo: "radio", opciones: ["Sí", "No", "No sé"] },
            { texto: "¿Te gustaría talleres de valores y ética?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Qué valores ves reflejados en tus compañeros?", tipo: "text" },
            { texto: "¿Algún mensaje sobre valores?", tipo: "text" }
        ]
    },
    {
        titulo: "Satisfacción General",
        preguntas: [
            { texto: "¿Estás satisfecho(a) con tu experiencia en el colegio?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Qué es lo que más te gusta de la institución?", tipo: "text" },
            { texto: "¿Qué cambiarías del colegio?", tipo: "text" },
            { texto: "¿Cómo te gustaría celebrar tus logros escolares?", tipo: "text" },
            { texto: "¿Recibes reconocimientos por tu desempeño?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Te gustaría tener más reconocimientos?", tipo: "radio", opciones: ["Sí", "No"] },
            { texto: "¿Cómo mejorarías la experiencia escolar?", tipo: "text" },
            { texto: "¿Te sientes orgulloso(a) de tu colegio?", tipo: "radio", opciones: ["Sí", "No", "A veces"] },
            { texto: "¿Recomendarías el colegio a otros estudiantes?", tipo: "radio", opciones: ["Sí", "No", "No sé"] },
            { texto: "¿Algún mensaje final sobre tu experiencia?", tipo: "text" }
        ]
    }
];

// ========================
// FUNCIONES DE LA APP
// ========================

const landingDiv = document.getElementById("landing");
const encuestasDiv = document.getElementById("encuestas");
const startBtn = document.getElementById("startBtn");

// Mostrar encuestas al hacer clic en "Ingresar"
startBtn.addEventListener("click", () => {
    landingDiv.style.display = "none";
    mostrarListaEncuestas();
    encuestasDiv.style.display = "block";
    window.scrollTo(0,0);
    mostrarBotonCompartir();
});

// Generar lista de encuestas
function mostrarListaEncuestas() {
    encuestasDiv.innerHTML = `<h2>Elige la encuesta que deseas responder</h2>
    <div class="encuesta-list">
        ${encuestas.map((e, idx) => `<div class="encuesta-item" onclick="mostrarEncuesta(${idx})">${e.titulo}</div>`).join('')}
    </div>
    <button class="btn" onclick="volverAlInicio()">Volver</button>`;
}

// Mostrar encuesta
window.mostrarEncuesta = function(idx) {
    const encuesta = encuestas[idx];
    encuestasDiv.innerHTML = `<div class="form-title">${encuesta.titulo}</div>
        <form id="formEncuesta">
            ${encuesta.preguntas.map((p, i) => renderPregunta(p, idx, i)).join('')}
            <button type="submit" class="btn">Enviar respuestas</button>
        </form>
        <button class="btn" onclick="mostrarListaEncuestas()">Volver a encuestas</button>
    `;
    document.getElementById("formEncuesta").onsubmit = (e) => enviarEncuesta(e, idx);
}

// Renderiza una pregunta según tipo
function renderPregunta(p, encuestaIdx, pregIdx) {
    if (p.tipo === 'radio') {
        return `<div class="form-group">
            <label>${pregIdx+1}. ${p.texto}</label>
            <div class="radio-group">
                ${p.opciones.map(op => `
                    <label>
                        <input type="radio" name="pregunta_${pregIdx}" value="${op}" required> ${op}
                    </label>
                `).join('')}
            </div>
        </div>`;
    } else if (p.tipo === 'text') {
        return `<div class="form-group">
            <label>${pregIdx+1}. ${p.texto}</label>
            <input type="text" name="pregunta_${pregIdx}" maxlength="250" required>
        </div>`;
    }
    return '';
}

// Guardar respuestas en LocalStorage
function enviarEncuesta(e, idx) {
    e.preventDefault();
    const form = e.target;
    const data = {};
    const encuesta = encuestas[idx];
    encuesta.preguntas.forEach((p, i) => {
        data[`pregunta_${i}`] = form[`pregunta_${i}`].value;
    });
    // Guardar en LocalStorage (puedes cambiar por envío a servidor si lo tienes)
    const key = `encuesta_${idx}_${Date.now()}`;
    localStorage.setItem(key, JSON.stringify({
        encuesta: encuesta.titulo,
        respuestas: data,
        fecha: new Date().toISOString()
    }));

    encuestasDiv.innerHTML = `
        <div class="success-message">¡Gracias por responder la encuesta!</div>
        <button class="btn" onclick="mostrarListaEncuestas()">Responder otra encuesta</button>
        <button class="btn" onclick="volverAlInicio()">Volver al inicio</button>
    `;
}

// Volver a la pantalla principal
window.volverAlInicio = function() {
    encuestasDiv.style.display = "none";
    landingDiv.style.display = "block";
    window.scrollTo(0,0);
}

// Compartir el enlace de la página
function mostrarBotonCompartir() {
    if (!document.getElementById("compartirLink")) {
        const div = document.createElement("div");
        div.className = "copy-link";
        div.id = "compartirLink";
        div.innerHTML = `
            <span>¡Comparte este enlace a tus compañeros!</span>
            <input type="text" value="${location.href}" readonly style="width:70%;padding:4px 5px; border-radius:5px; border:1px solid #ffc;">
            <button onclick="copiarLink()" class="btn" style="padding:7px 12px;font-size:0.97em;">Copiar</button>
        `;
        encuestasDiv.parentNode.insertBefore(div, encuestasDiv);
    }
}

// Copiar enlace al portapapeles
window.copiarLink = function() {
    const input = document.querySelector("#compartirLink input");
    input.select();
    document.execCommand('copy');
    alert("¡Enlace copiado!");
}