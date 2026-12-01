/* =========================================================
   Contenido del mapa mental — IA y educación (Grupo 2)
   Fuentes: lecturas de clase + 5 informes Consensus
   En los textos, {Clave} se convierte en una cita clicable.
   ========================================================= */

const QUESTIONS = [
  {
    id: "q1", n: 1, side: "right", color: "#4C6EF5",
    label: "¿Desarrolla capacidades o crea dependencia?",
    verdict: "Depende de qué trabajo conserva el estudiante",
    full: "¿La inteligencia artificial está ayudando a los estudiantes a desarrollar sus capacidades o está haciendo que dependan cada vez más de ella para pensar y resolver problemas?",
    answer: "Las dos cosas. La IA desarrolla capacidades cuando guía el razonamiento, pero crea dependencia cuando reemplaza la práctica del estudiante.",
    summary: "Los estudios separan el apoyo que amplía la comprensión de la automatización que reemplaza el aprendizaje {Wang2026} {ZhuQ2026}. Que alguien use la IA seguido no significa que dependa de ella de forma dañina. Esa dependencia empieza cuando la IA reemplaza el razonamiento, la verificación o la autorregulación del propio estudiante {He2026} {An2026}.",
    meter: { q: "¿La IA ayuda a los estudiantes a desarrollar sus capacidades para pensar y resolver problemas?", N: 38, yes: 34, possibly: 0, mixed: 39, no: 26 },
    search: { retrieved: "2,8 M", eligible: 326, included: 100 },
    conclusion: "La IA puede ser tutor o sustituto del pensamiento. La evidencia favorece usarla para explicar, cuestionar y orientar, conservando oportunidades para resolver problemas sin ella.",
    keyline: "La prueba decisiva no es cuánto mejora una tarea con IA, sino cuánto puede comprender y resolver después el estudiante sin ella.",
    gaps: [
      "La mayoría de estudios son con universitarios y miden efectos a corto plazo {Bendl2026}.",
      "Falta seguimiento para saber si las dificultades son temporales o duraderas {Bastani2025}.",
      "Los resultados neuronales preliminares vienen de muestras pequeñas y no permiten hablar de daño cerebral {Kosmyna2025} {He2026}."
    ],
    children: [
      {
        id: "q1-perf", label: "Rendimiento ≠ aprendizaje", hint: "+48 % en práctica, −17 % sin IA", strength: "Fuerte",
        text: [
          "Es la conclusión más sólida: <b>mejorar el producto no es lo mismo que mejorar al estudiante</b>. Entregar un buen texto o un buen código no prueba que después se pueda explicar, recordar o aplicar lo aprendido {Yan2025}.",
          "En un experimento con casi mil estudiantes de matemáticas, quienes tenían acceso libre a GPT mejoraron un <b>48 %</b> durante la práctica, pero en el examen sin IA rindieron un <b>17 % menos</b> {Bastani2025}.",
          "El mismo patrón aparece en otros estudios. A los 45 días, la retención fue de 57,5 % en el grupo que usó ChatGPT frente a 68,5 % en el grupo sin IA {Barcaui2025}. Con IA salieron mejores ensayos, pero sin diferencias en transferencia {Fan2024}. En programación hubo mejores ejercicios sin mayor comprensión conceptual {Bassner2025}."
        ],
        stats: [["+48 %", "práctica con IA"], ["−17 %", "examen sin IA"], ["57,5 vs 68,5 %", "retención a 45 días"]],
        cites: ["Bastani2025", "Yan2025", "Barcaui2025", "Fan2024", "Bassner2025"]
      },
      {
        id: "q1-dev", label: "Desarrolla cuando guía", hint: "Explicar, cuestionar, dialogar", strength: "Moderada",
        text: [
          "Los beneficios existen, aunque no en todos los casos. Un metaanálisis de 35 experimentos encontró un <b>efecto promedio moderado</b>, y otros estudios reportan mejoras en el pensamiento de orden superior {Wu2026} {Zhao2025} {Dibek2024}.",
          "Lo que importa es cómo se interactúa con la IA. Cuestionar sus argumentos y contrastar sus respuestas con otras fuentes se asocia con un aprendizaje más activo {Anwar2025} {Balart2026}. El <b>diálogo socrático</b> favoreció la reflexión y estrategias orientadas a comprender {Sun2026} {Brender2026}.",
          "Ojo: hubo estudios donde agregar más andamiaje no produjo diferencias claras {Melanou2026}."
        ],
        cites: ["Wu2026", "Zhao2025", "Dibek2024", "Anwar2025", "Balart2026", "Sun2026", "Brender2026"]
      },
      {
        id: "q1-dep", label: "Dependencia cuando sustituye", hint: "Delegar el razonamiento central", strength: "Moderada",
        text: [
          "Delegar tareas en la IA no siempre es malo. El riesgo crece cuando se delegan los <b>procesos centrales del aprendizaje</b> {Nakamura2026} {ZhuQ2026}.",
          "En un experimento, quienes usaron ChatGPT se esforzaron menos, pero sus argumentos fueron menos relevantes que los de quienes buscaron en la web {Stadler2024}. Recibir el código hecho desplazó el razonamiento que se necesitaba para resolver el problema {Liao2024}.",
          "Además, los estudiantes <b>no siempre se dan cuenta</b> de que están aprendiendo menos {Bastani2025} {LiuD2026}."
        ],
        cites: ["Nakamura2026", "ZhuQ2026", "Stadler2024", "Liao2024", "LiuD2026"]
      },
      {
        id: "q1-selfreg", label: "La autorregulación marca la diferencia", hint: "Buscadores de conocimiento vs. de atajos",
        text: [
          "Quienes saben autorregularse suelen sacarle más provecho a la IA, y la presión académica se relaciona con usarla más {Zhao2025} {Abbas2024}.",
          "En estudiantes checos de séptimo grado, valorar la IA por encima de comprender se asoció con peores resultados. Usarla con frecuencia no se asoció con ninguna ventaja {Lintner2026}.",
          "Las encuestas muestran dos perfiles: los que <b>buscan conocimiento</b> y los que <b>buscan atajos</b> {Hugerth2025}."
        ],
        cites: ["Zhao2025", "Abbas2024", "Lintner2026", "Hugerth2025"]
      },
      {
        id: "q1-readings", label: "Lo que dicen nuestras lecturas", hint: "Royce & Bennett · González Cano", readings: true,
        text: [
          "Esta pregunta se responde directamente en las lecturas 2 y 4.",
          "Christine Anne Royce y Valerie Bennett explican que la IA <b>puede facilitar el aprendizaje y fortalecer el análisis</b>, pero que depender demasiado de ella puede debilitar el pensamiento crítico y la resolución de problemas {Royce}.",
          "Pablo González Cano explica que la IA puede favorecer el pensamiento crítico <b>si se usa de manera adecuada</b>, y advierte que aceptar sus respuestas sin cuestionarlas afecta la capacidad de reflexión {GonzalezCano}."
        ],
        cites: ["Royce", "GonzalezCano"]
      }
    ]
  },
  {
    id: "q2", n: 2, side: "right", color: "#0CA678",
    label: "¿Limitar o integrar libremente?",
    verdict: "Integrar con límites pedagógicos",
    full: "¿Debería limitarse el uso de la inteligencia artificial en la educación para proteger el pensamiento crítico y la creatividad, o debería integrarse libremente como una herramienta de aprendizaje?",
    answer: "Ninguna de las dos opciones tal cual. La IA debe integrarse con límites pedagógicos: ni prohibirla del todo ni dejarla libre sin supervisión.",
    summary: "La pregunta no es simplemente <i>restringir o liberar</i>, sino <b>qué actividades conserva el alumno y cuáles le delega a la herramienta</b> {Nakamura2026}. Los beneficios son reales: un metaanálisis de 49 artículos encontró efectos positivos sobre el rendimiento y la motivación, aunque variaron según el nivel educativo, la disciplina y la duración {LiuX2025}.",
    meter: { q: "¿Puede el uso sin restricciones de IA perjudicar el aprendizaje de los estudiantes?", N: 20, yes: 25, possibly: 0, mixed: 40, no: 35 },
    search: { retrieved: "3,3 M", eligible: 437, included: 50 },
    conclusion: "La opción mejor respaldada es integrar la IA con límites según la tarea y el objetivo, dejando espacio para razonar y crear sin ayuda. Limitar que la IA reemplace el esfuerzo intelectual no es lo mismo que prohibirla.",
    keyline: "Integrarla, sí; permitir que piense y cree sistemáticamente por el estudiante, no.",
    gaps: [
      "No se sabe si los beneficios se mantienen al retirar la herramienta, porque muchos estudios son breves {Fan2024}.",
      "Falta ver cómo cambian los efectos según la edad, los conocimientos previos y la autorregulación {Zhao2025}.",
      "Pregunta abierta del informe: <b>¿cuándo conviene permitir la IA durante la resolución de problemas?</b> Es nuestra pregunta 5 {Rotter2026}."
    ],
    children: [
      {
        id: "q2-risk", label: "El acceso libre tiene riesgos", hint: "Mejores entregas, peor transferencia", strength: "Moderada",
        text: [
          "El acceso a la IA sin salvaguardas mejoró la práctica un 48 %, pero <b>redujo un 17 %</b> el desempeño en el examen posterior sin IA {Bastani2025}.",
          "En escritura, 117 universitarios sacaron mejores notas en sus ensayos, pero sin diferencias en adquisición ni transferencia de conocimiento {Fan2024}. En programación hubo mejores resultados inmediatos, pero <b>peor transferencia a largo plazo</b> {LiS2025}.",
          "ChatGPT redujo la carga mental, pero produjo razonamientos de menor calidad que buscar en Google {Stadler2024}.",
          "Los riesgos están documentados, pero el daño no es inevitable: el diseño pedagógico cambia los efectos {Nasr2025}."
        ],
        cites: ["Bastani2025", "Fan2024", "LiS2025", "Stadler2024", "Nasr2025"]
      },
      {
        id: "q2-design", label: "El diseño pedagógico cambia el resultado", hint: "Tutor ≠ redactor", strength: "Moderada",
        text: [
          "Un tutor diseñado para proteger el aprendizaje <b>mitigó en gran parte</b> el daño que causaba el acceso libre {Bastani2025}.",
          "ChatTutor superó a ChatGPT genérico en conocimiento conceptual, tanto en la universidad como en secundaria {Makransky2025}. Los beneficios duraron más en quienes usaron la IA <b>como tutor y no como redactor</b> {ContractorReyes2026}.",
          "Los beneficios son mayores en estudiantes con más capacidad de autorregulación {Zhao2025}. Aun así, más guía no garantiza mejoras: en 175 estudiantes no hubo diferencias entre distintos niveles de apoyo {Melanou2026}."
        ],
        cites: ["Bastani2025", "Makransky2025", "ContractorReyes2026", "Zhao2025", "Melanou2026"]
      },
      {
        id: "q2-creat", label: "Pensamiento crítico y creatividad", hint: "Más beneficio en problemas que en creatividad", strength: "Débil (daño creativo)",
        text: [
          "Un metaanálisis de 29 estudios encontró un efecto positivo moderado sobre el pensamiento de orden superior, <b>mayor para resolver problemas que para la creatividad</b> {Zhao2025}. Una revisión de 38 estudios reportó resultados positivos en pensamiento crítico en el <b>62,5 %</b> de los casos {Sardi2025}.",
          "En creatividad la conclusión debe ser más prudente. Un estudio encontró oportunidades para el pensamiento divergente, pero también efectos negativos sobre la creatividad y la confianza creativa {Habib2023}. Un metaanálisis preliminar encontró una pequeña mejora creativa junto con una <b>reducción considerable de la diversidad de ideas</b> {Niklas2025}. Esto conecta con la pregunta 3.",
          "No hay evidencia suficiente para afirmar que la IA cause un deterioro creativo duradero y generalizado {Yan2024}."
        ],
        cites: ["Zhao2025", "Sardi2025", "Habib2023", "Niklas2025", "Yan2024"]
      },
      {
        id: "q2-noban", label: "Prohibir tampoco se justifica", hint: "Accesibilidad, equidad, formación",
        text: [
          "Prohibirla en todos los casos no tiene sustento: la IA tiene beneficios pedagógicos, responde a <b>necesidades de accesibilidad</b> y plantea riesgos de desigualdad que piden políticas diferenciadas {WangH2024} {Shepherd2026}.",
          "Integrarla bien exige <b>formación docente, protección de datos y atención a los sesgos</b>, no solo reglas contra la copia {Yan2024} {GarciaLopez2025} {WangN2024}."
        ],
        cites: ["WangH2024", "Shepherd2026", "Yan2024", "GarciaLopez2025", "WangN2024"]
      },
      {
        id: "q2-practice", label: "Cómo integrarla en la práctica", hint: "Justificar, contrastar, evaluar procesos",
        text: [
          "La literatura respalda <b>pedir justificaciones, contrastar fuentes y evaluar el proceso</b>, además del producto final {Balart2026} {Zhai2024}.",
          "Construir y ampliar conocimiento se asocia con un aprendizaje más profundo que solo reproducir respuestas {Pallant2025}.",
          "Marcos como la <b>escala AIAS</b> sirven para definir cuánto uso de IA se permite según el objetivo de cada tarea {Perkins2024AIAS}. Ver la pregunta 4."
        ],
        cites: ["Balart2026", "Zhai2024", "Pallant2025", "Perkins2024AIAS"]
      },
      {
        id: "q2-readings", label: "Lo que dicen nuestras lecturas", hint: "Lorenzo, Fernández Sánchez & Fernández Menor", readings: true,
        text: [
          "La pregunta se responde principalmente en la lectura 3: <i>Usar la IA sin entenderla: ¿qué consecuencias tiene para los estudiantes?</i> (2026).",
          "Juan José Lorenzo, Andrea Fernández Sánchez e Isabel Fernández Menor explican que la IA <b>no debe prohibirse, sino usarse de manera responsable</b>. Los estudiantes deben aprender a <b>verificar la información, contrastar fuentes e identificar posibles sesgos</b> {Lorenzo2026}."
        ],
        cites: ["Lorenzo2026"]
      }
    ]
  },
  {
    id: "q3", n: 3, side: "right", color: "#F08C00",
    label: "¿Estandariza el pensamiento?",
    verdict: "Riesgo real, pero no inevitable",
    full: "¿Puede el uso de la inteligencia artificial en la educación conducir a una estandarización del pensamiento, haciendo que los estudiantes desarrollen posturas cada vez más similares y menos críticas?",
    answer: "Sí, la IA puede llevar a pensamientos más parecidos, pero perder la capacidad crítica no es inevitable.",
    summary: "Escribir de forma parecida, compartir opiniones y razonar con menos sentido crítico son <b>tres efectos diferentes</b>. La evidencia más directa muestra una homogeneización pequeña, que depende de la tarea y de la forma de interactuar {DeRooij2026}. Los modelos pueden reforzar estilos dominantes y reducir voces alternativas {Sourati2026} {Agarwal2025}.",
    meter: { q: "¿El uso de IA homogeneiza el pensamiento y reduce el pensamiento crítico de los estudiantes?", N: 8, yes: 25, possibly: 38, mixed: 0, no: 38 },
    search: { retrieved: "1,8 M", eligible: 347, included: 100 },
    conclusion: "Existe un riesgo real de que la IA acerque expresiones, ideas y algunas opiniones, sobre todo si reemplaza la elaboración propia. No está demostrado que produzca inevitablemente estudiantes menos críticos o creencias cada vez más iguales.",
    keyline: "La diferencia central es usarla como un interlocutor al que se puede cuestionar o como una autoridad que decide por el alumno.",
    gaps: [
      "Faltan estudios de largo plazo: abundan las intervenciones breves y los estudios de percepción {Raitskaya2025} {Ming2026}.",
      "Falta repetir los estudios en otros idiomas y con otros modelos de IA {Inoshita2026}.",
      "¿Basta con advertir sobre los sesgos? Las advertencias no evitaron que las opiniones se desplazaran {WilliamsCeci2026}."
    ],
    children: [
      {
        id: "q3-converge", label: "Convergencia de ideas", hint: "Homogeneización pequeña y dependiente de la tarea", strength: "Moderada",
        text: [
          "Un metaanálisis encontró una <b>homogeneización pequeña</b> en tareas de cocreación con IA: cada persona mejora su trabajo, pero el conjunto se vuelve más parecido {DeRooij2026}.",
          "En ingeniería de diseño hubo menos divergencia semántica, pero <b>no menos originalidad</b>, así que la convergencia depende de qué se mida {BaltaSalvador2025}. Otro estudio observó una convergencia prematura y menos diversidad de soluciones que en equipos solo humanos {Tsakalerou2026}."
        ],
        cites: ["DeRooij2026", "BaltaSalvador2025", "Tsakalerou2026"]
      },
      {
        id: "q3-bias", label: "Sesgos culturales y de opinión", hint: "Estilos occidentales, opiniones desplazadas", strength: "Débil (creencias uniformes)",
        text: [
          "Las sugerencias de la IA <b>acercan la escritura a estilos occidentales</b> y borran matices culturales {Agarwal2025}. Cinco versiones de GPT mostraron valores parecidos a los de países anglófonos y europeos protestantes {Tao2024}.",
          "En dos experimentos prerregistrados, los asistentes de escritura sesgados <b>desplazaron las opiniones</b> de los usuarios hacia la postura del asistente, aunque no fue en aulas {WilliamsCeci2026}. En escritura académica se observaron menos matices y autorreferencias {McKinley2026}.",
          "Que la IA vuelva iguales las creencias de los estudiantes de forma duradera tiene <b>evidencia débil</b>, porque falta demostrarlo a largo plazo {Helal2025}."
        ],
        cites: ["Agarwal2025", "Tao2024", "WilliamsCeci2026", "McKinley2026", "Helal2025"]
      },
      {
        id: "q3-use", label: "Uso frecuente vs. uso selectivo", hint: "La voz propia se conserva eligiendo cuándo", strength: "Moderada",
        text: [
          "En estudiantes turcos, usar la IA con frecuencia se relacionó con <b>menos originalidad y argumentación</b>, mientras que usarla de forma selectiva <b>conservó mejor la voz personal</b> {Tekir2026}.",
          "Las encuestas asocian la dependencia con un menor razonamiento, aunque no demuestran causalidad {Gerlich2025}. La <b>autorregulación</b> modera estas asociaciones y protege en parte la autonomía {LiS2026} {Xu2025}."
        ],
        cites: ["Tekir2026", "Gerlich2025", "LiS2026", "Xu2025"]
      },
      {
        id: "q3-protect", label: "Condiciones que protegen", hint: "Crítica, debate y diálogo socrático", strength: "Moderada",
        text: [
          "Una intervención de 12 semanas con crítica individual y revisión colaborativa mejoró el pensamiento crítico en pruebas estandarizadas {Hong2025}. Los debates y los agentes socráticos mejoraron la argumentación {DeLaPuente2024} {Namaziandost2026}.",
          "Cuando el modelo reescribía los textos, la diversidad y la sensación de autoría bajaron. Cuando la interacción la dirigía la persona, ambas se preservaron {Maier2026}.",
          "La guía no garantiza resultados: con 58 estudiantes no hubo cambios significativos {LiangWu2024}."
        ],
        cites: ["Hong2025", "DeLaPuente2024", "Namaziandost2026", "Maier2026", "LiangWu2024"]
      },
      {
        id: "q3-readings", label: "Lo que dicen nuestras lecturas", hint: "Sin respuesta: un vacío que cubrió Consensus", readings: true,
        text: [
          "<b>Ninguna de las lecturas de clase respondía esta pregunta.</b>",
          "Por eso el informe de Consensus fue clave aquí: reunió 100 artículos sobre homogeneización, sesgo cultural y pensamiento crítico para llenar ese vacío."
        ],
        cites: []
      }
    ]
  },
  {
    id: "q4", n: 4, side: "left", color: "#E64980",
    label: "¿Cambia la forma de evaluar?",
    verdict: "Sí: tareas, corrección y evidencias",
    full: "¿El uso de la inteligencia artificial está cambiando la manera en que los profesores evalúan el conocimiento de sus estudiantes?",
    answer: "Sí. La IA está cambiando cómo evalúan los profesores, aunque sus beneficios educativos dependen del contexto.",
    summary: "Hay <b>dos transformaciones</b>. Por un lado, los profesores usan la IA para corregir, dar comentarios y seguir el progreso {Celik2022}. Por otro, como los estudiantes pueden producir trabajos con IA, se están <b>rediseñando las evaluaciones</b> {Le2024}. La pregunta ya no es solo cómo calificar una entrega, sino <b>cómo comprobar quién entiende lo que presenta</b>.",
    meter: { q: "¿La IA está cambiando cómo los docentes evalúan?", N: 10, yes: 80, possibly: 10, mixed: 10, no: 0 },
    search: { retrieved: "1,7 M", eligible: 359, included: 50 },
    conclusion: "La IA está cambiando qué tareas se asignan, cómo se corrigen y qué pruebas de comprensión se piden. El cambio mejor sustentado combina apoyo automatizado con más atención al proceso. No demuestra que la IA pueda reemplazar el juicio docente.",
    keyline: "La transformación está documentada; su valor depende de que permita comprobar mejor lo que cada estudiante sabe y comprende.",
    gaps: [
      "No se sabe si las nuevas evaluaciones miden mejor el aprendizaje independiente y sostenido {Weng2024}.",
      "Las herramientas cambian tan rápido que las conclusiones quedan desactualizadas {Perkins2024Det}.",
      "Que la evaluación se rediseñe no garantiza un aprendizaje duradero (evidencia débil) {Khlaif2025}."
    ],
    children: [
      {
        id: "q4-redesign", label: "Rediseño de tareas", hint: "Proceso, defensas orales, etapas", strength: "Moderada",
        text: [
          "61 docentes rediseñaron sus evaluaciones con enfoques centrados en el <b>proceso</b>, la colaboración con IA y la aplicación práctica {Khlaif2025}. En una encuesta a 318 educadores, los cambios apuntaron al pensamiento de orden superior, la ética y la interacción presencial {Bower2024}.",
          "Se incorporan <b>defensas orales y entregas por etapas</b> {Ncube2025}, y se evalúa la capacidad de <b>cuestionar lo que genera la IA</b> {Furze2024}.",
          "No todos están de acuerdo: algunos estudiantes sienten que estas tareas les restringen la creatividad {Smolansky2023}. Además, las tareas «auténticas» por sí solas no impiden el uso de IA {Kofinas2025}."
        ],
        cites: ["Khlaif2025", "Bower2024", "Ncube2025", "Furze2024", "Smolansky2023", "Kofinas2025"]
      },
      {
        id: "q4-grading", label: "Calificar con IA: fiabilidad limitada", hint: "Mejor en preguntas cerradas; tiende a inflar notas", strength: "Moderada",
        text: [
          "Una revisión de 42 estudios encontró que la IA califica mejor <b>preguntas cerradas y respuestas breves</b> que trabajos complejos o creativos {Jukiewicz2026}.",
          "En ensayos escolares, el modelo o1 alcanzó una correlación de <b>0,74</b> con los docentes, pero <b>puso notas más altas</b> {Sessler2025}. En 91 ensayos universitarios, la IA coincidió con los docentes mucho menos que los docentes entre sí {Zacharis2025} {Usher2025}.",
          "Agregar una rúbrica reduce la variabilidad, pero no la elimina: también hacen falta ejemplos y reglas de decisión {GarciaVarela2025}."
        ],
        stats: [["0,74", "correlación IA–docente"], ["42", "estudios revisados"]],
        cites: ["Jukiewicz2026", "Sessler2025", "Zacharis2025", "Usher2025", "GarciaVarela2025"]
      },
      {
        id: "q4-feedback", label: "Retroalimentación y seguimiento", hint: "Complementa al docente, no lo sustituye", strength: "Moderada",
        text: [
          "En cinco colegios noruegos se valoró la retroalimentación inmediata, aunque a algunos estudiantes les pareció <b>demasiado general</b> {Burner2025}. Los docentes escolares avanzan en crear y calificar evaluaciones con IA, pero les cuesta lograr comentarios fiables {Ciampa2024}.",
          "La aceptación es mayor cuando los comentarios automáticos <b>complementan</b> los del docente en lugar de reemplazarlos {Roe2026}. Una revisión de 83 artículos encontró resultados positivos, negativos y mixtos {ShiAryadoust2024}.",
          "La analítica permite detectar a los estudiantes en riesgo, más allá de la prueba final {LiangJ2025}."
        ],
        cites: ["Burner2025", "Ciampa2024", "Roe2026", "ShiAryadoust2024", "LiangJ2025"]
      },
      {
        id: "q4-detect", label: "Detectar ≠ evaluar", hint: "Detectores frágiles, riesgo de acusaciones falsas", strength: "Moderada",
        text: [
          "Los detectores de IA <b>fallan si se modifica un poco el texto</b> y pueden generar acusaciones falsas {Perkins2024Det} {Chaka2024}.",
          "Docentes con experiencia no siempre distinguieron los trabajos hechos con IA, y sus sospechas afectaron la calificación {Kofinas2025}.",
          "Por eso la salida no es vigilar más, sino <b>repensar qué cuenta como evidencia de aprendizaje</b>."
        ],
        cites: ["Perkins2024Det", "Chaka2024", "Kofinas2025"]
      },
      {
        id: "q4-aias", label: "Escala AIAS", hint: "Niveles explícitos de uso permitido",
        text: [
          "La <b>AI Assessment Scale</b> sirve para decidir qué nivel de uso de IA es compatible con el objetivo de cada evaluación {Perkins2024AIAS}.",
          "En una prueba piloto se registraron menos infracciones, aunque también cambiaron las normas que las definían {Furze2024}. Corregir más rápido no siempre significa menos trabajo total, porque aparecen tareas de auditoría y revisión de rúbricas {FajardoRamos2025}."
        ],
        cites: ["Perkins2024AIAS", "Furze2024", "FajardoRamos2025"]
      }
    ]
  },
  {
    id: "q5", n: 5, side: "left", color: "#7950F2",
    label: "¿Cuándo permitir la IA al resolver problemas?",
    verdict: "Después de intentar, y con andamiaje",
    full: "¿Cuándo conviene permitir la IA durante la resolución de problemas?",
    answer: "Depende del objetivo, del momento, del diseño de la herramienta y del perfil del estudiante.",
    summary: "La IA puede mejorar mucho el rendimiento inmediato, pero eso no se traduce automáticamente en aprendizaje duradero {Kovari2026} {Yan2025}. La llamada <b>frontera tecnológica irregular</b> lo resume: la IA mejora el rendimiento dentro de lo que sabe hacer, pero lo empeora fuera de eso {DellAcqua2026}. Lo que organiza el diseño de la enseñanza es si la ayuda <b>preserva o desplaza</b> el esfuerzo de recordar por cuenta propia {Morales2026}.",
    meter: { q: "¿Permitir IA durante la resolución de problemas mejora el aprendizaje?", N: 22, yes: 27, possibly: 5, mixed: 32, no: 36 },
    search: { retrieved: "2,9 M", eligible: 433, included: 50 },
    conclusion: "La IA conviene cuando el objetivo es producir un resultado de calidad en tareas dentro de lo que sabe hacer, cuando el estudiante ya intentó por su cuenta y cuando la herramienta guía el razonamiento en lugar de reemplazarlo.",
    keyline: "Rendimiento asistido y aprendizaje independiente no son lo mismo: son resultados diferentes que piden una evaluación y un diseño de enseñanza distintos.",
    gaps: [
      "No hay estudios de más de un semestre que muestren si los déficits se acumulan o se compensan {Fan2024}.",
      "El andamiaje se ha estudiado sobre todo en matemáticas y programación; las ciencias sociales y la escritura argumentativa están poco representadas.",
      "Casi no hay evidencia sobre estudiantes con discapacidades de aprendizaje {Seung2026}."
    ],
    children: [
      {
        id: "q5-harm", label: "Cuándo perjudica", hint: "Acceso irrestricto antes de intentar", strength: "Fuerte",
        text: [
          "Dar acceso libre a la IA durante la práctica <b>reduce el desempeño posterior</b>: +48 % en la práctica y −17 % en el examen sin IA {Bastani2025}. Quienes delegaron todo el código en la IA rindieron un 17 % menos (d = 0,738) {ShenTamkin2026}.",
          "La IA también <b>reduce la persistencia</b>: con ella, más participantes abandonaron los problemas y luego rindieron peor sin ayuda {LiuG2026}. La retención a 45 días fue de 57,5 % frente a 68,5 % {Barcaui2025}.",
          "Incluso los expertos se vieron afectados. Desarrolladores con experiencia tardaron <b>un 19 % más</b>, aunque esperaban terminar un 24 % antes {Joel2025}. Fuera de la frontera de la IA, los consultores tuvieron un 19 % menos de soluciones correctas {DellAcqua2026}."
        ],
        stats: [["−17 %", "examen sin IA"], ["+19 %", "tiempo en expertos"], ["d = 0,738", "pérdida de habilidad"]],
        cites: ["Bastani2025", "ShenTamkin2026", "LiuG2026", "Barcaui2025", "Joel2025", "DellAcqua2026"]
      },
      {
        id: "q5-benefit", label: "Cuándo beneficia", hint: "Dentro de su frontera y como tutor",
        text: [
          "Cuando la tarea está dentro de la frontera de la IA, los usuarios completaron un <b>12,2 % más de tareas, un 25,1 % más rápido</b> y con mejor calidad {DellAcqua2026}.",
          "En física, los estudiantes aprendieron <b>más del doble en menos tiempo</b> con un tutor de IA que en una clase de aprendizaje activo {AITutor2024}. En matemáticas, las pistas generadas con ChatGPT dieron ganancias equivalentes a las de tutores humanos {Pardos2024}.",
          "Usarla para <b>aumentar</b> lo que uno hace (como tutor) mantuvo lo aprendido una semana después. Usarla para <b>automatizar</b> (que escriba por uno) hizo que se perdiera {ContractorReyes2026}."
        ],
        stats: [["+12,2 %", "tareas completadas"], ["×2", "aprendizaje con tutor IA"]],
        cites: ["DellAcqua2026", "AITutor2024", "Pardos2024", "ContractorReyes2026"]
      },
      {
        id: "q5-timing", label: "Primero intentar, después IA", hint: "Fallo productivo: g = 0,36", strength: "Moderada",
        text: [
          "El momento importa. Un metaanálisis de 53 estudios encontró un efecto moderado a favor de <b>resolver primero y recibir instrucción después</b> (g = 0,36), y mayor aún (g de 0,37 a 0,58) cuando se aplica bien el <b>fallo productivo</b> {SinhaKapur2021}.",
          "Recibir ayuda de la IA antes de intentar mejora el rendimiento inmediato, pero <b>debilita</b> la capacidad de recordar sin apoyo, la calidad de las explicaciones y la transferencia {Morales2026}.",
          "Pedir ayuda en los pasos difíciles ayuda a aprender, pero pedir demasiada se asocia con peores resultados {Roll2014}."
        ],
        cites: ["SinhaKapur2021", "Morales2026", "Roll2014"]
      },
      {
        id: "q5-scaffold", label: "Andamiaje, no respuestas", hint: "Pistas que no regalan la solución", strength: "Moderada",
        text: [
          "Un tutor que da pistas sin entregar la solución completa (Iris) preservó la motivación. ChatGPT sin restricciones, en cambio, creó una <b>«trampa de comodidad»</b>: los estudiantes preferían lo que menos les enseñaba {Bassner2025}.",
          "El GPT Tutor con salvaguardas mejoró el rendimiento asistido un <b>127 %</b> y mitigó el daño al aprendizaje {Bastani2025}. El apoyo metacognitivo mejora la autorregulación {Xu2025}, y herramientas como HelpCoach llevan a hacer preguntas más precisas y a recordar más {Jin2026} {Malik2026}."
        ],
        cites: ["Bassner2025", "Bastani2025", "Xu2025", "Jin2026", "Malik2026"]
      },
      {
        id: "q5-literacy", label: "Alfabetización en IA", hint: "Evitar el sesgo de automatización",
        text: [
          "El <b>sesgo de automatización</b> (aceptar lo que dice la IA sin verificarlo) es mayor en quienes saben <i>algo</i> de IA. Es una especie de efecto Dunning-Kruger: quienes saben mucho dependen de forma más equilibrada {RomeoConti2025}.",
          "Por eso, saber cómo funciona la IA no es solo deseable: es una <b>condición necesaria</b> para que la ayuda sirva {Yan2024}."
        ],
        cites: ["RomeoConti2025", "Yan2024"]
      },
      {
        id: "q5-guide", label: "Guía de decisión", hint: "Objetivo · momento · diseño · perfil",
        html: `
          <p>La respuesta no es universal. Según el informe, hay cuatro variables que deciden {Kovari2026} {Nakamura2026}:</p>
          <div class="guide">
            <div class="g-row"><div class="g-k">Objetivo</div><div class="g-ok">Producir un resultado de calidad</div><div class="g-no">Aprender la habilidad</div></div>
            <div class="g-row"><div class="g-k">Momento</div><div class="g-ok">Después de un intento propio</div><div class="g-no">Antes de cualquier esfuerzo</div></div>
            <div class="g-row"><div class="g-k">Diseño</div><div class="g-ok">Andamiaje y pistas</div><div class="g-no">Respuesta directa</div></div>
            <div class="g-row"><div class="g-k">Perfil</div><div class="g-ok">Experto, o con necesidades de accesibilidad</div><div class="g-no">Novato sin conocimientos previos</div></div>
          </div>
          <p class="g-legend"><span class="ok-dot"></span> conviene permitirla <span class="no-dot"></span> conviene restringirla</p>`,
        cites: ["Kovari2026", "Nakamura2026"]
      }
    ]
  }
];

/* ---------- Ideas transversales que conectan preguntas ---------- */
const THEMES = [
  {
    id: "t1", color: "#E03131", label: "Rendimiento ≠ aprendizaje",
    desc: "Es el hilo más fuerte de toda la investigación. Con IA el estudiante <b>entrega mejores productos</b>, pero eso no prueba que <b>aprenda más</b>. El experimento de Bastani et al. (2025) aparece en 4 de los 5 informes: +48 % en la práctica, −17 % en el examen sin IA. Por eso la evaluación (P4) también tiene que cambiar.",
    chain: ["q1-perf", "q2-risk", "q3-use", "q5-harm", "q4-redesign"]
  },
  {
    id: "t2", color: "#2F9E44", label: "El diseño pedagógico decide",
    desc: "La misma tecnología produce resultados opuestos según cómo se use. Un tutor con salvaguardas, el diálogo socrático y las pistas graduadas protegen el aprendizaje. Las respuestas directas lo reemplazan. Es el puente entre P1, P2, P3 y P5.",
    chain: ["q1-dev", "q2-design", "q3-protect", "q5-scaffold"]
  },
  {
    id: "t3", color: "#1098AD", label: "Autorregulación y alfabetización",
    desc: "No todos los estudiantes se ven afectados igual. Quienes se autorregulan y entienden cómo funciona la IA le sacan provecho. Quienes buscan atajos o confían de más en ella corren más riesgo de dependencia.",
    chain: ["q1-selfreg", "q2-design", "q3-use", "q5-literacy"]
  },
  {
    id: "t4", color: "#E8590C", label: "Verificar, contrastar, cuestionar",
    desc: "Es la idea que comparten nuestras <b>lecturas de clase</b> y los informes: el pensamiento crítico se protege cuando el estudiante verifica, contrasta fuentes y cuestiona a la IA en lugar de aceptarla como autoridad. Y eso es justamente lo que las nuevas evaluaciones empiezan a pedir.",
    chain: ["q1-readings", "q2-readings", "q2-practice", "q3-protect", "q4-redesign"]
  },
  {
    id: "t5", color: "#9C36B5", label: "Límites graduados",
    desc: "En vez de prohibir o liberar, la evidencia apunta a <b>niveles de uso según el objetivo</b>: la escala AIAS para evaluar, el «primero intentar» para aprender y la guía objetivo–momento–diseño–perfil. La pregunta abierta del informe 2 es justamente nuestra pregunta 5.",
    chain: ["q2-practice", "q4-aias", "q5-timing", "q5-guide"]
  },
  {
    id: "t6", color: "#C2255C", label: "Creatividad y diversidad de ideas",
    desc: "La IA puede mejorar cada trabajo por separado y al mismo tiempo volver más parecido el conjunto. Lo que el informe 2 dice sobre creatividad se conecta con la homogeneización y el sesgo cultural de la pregunta 3.",
    chain: ["q2-creat", "q3-converge", "q3-bias"]
  }
];

const CENTER = {
  id: "root",
  label: "IA en la educación",
  sub: "¿Aliada para pensar o muleta cognitiva?",
  thesis: "La IA no es buena ni mala en sí misma. <b>Lo que decide es qué trabajo intelectual conserva el estudiante</b>: cuando la IA explica, cuestiona y guía, desarrolla capacidades; cuando piensa por él, crea dependencia.",
  answers: [
    ["q1", "Desarrolla o crea dependencia según el uso. Rendimiento no es lo mismo que aprendizaje."],
    ["q2", "Integrarla con límites pedagógicos, sin prohibirla ni dejarla libre."],
    ["q3", "Puede volver más parecidas las ideas, pero perder el sentido crítico no es inevitable."],
    ["q4", "Sí: cambian las tareas, la corrección y las pruebas de comprensión."],
    ["q5", "Después de un intento propio, con andamiaje y según el objetivo."]
  ],
  unknown: [
    "Casi no hay estudios longitudinales: no sabemos qué capacidades quedan después de meses o años de usar IA.",
    "La evidencia se concentra en universitarios, matemáticas, programación y escritura.",
    "Muchos resultados vienen de encuestas y autoinformes, que no demuestran causalidad."
  ]
};

/* ---------- Referencias ---------- */
const REFS = {
  Royce: { s: "Royce & Bennett", a: "Royce, C. A., & Bennett, V.", y: "s.f.", t: "To Think or Not to Think: The Impact of AI on Critical-Thinking Skills", j: "NSTA (lectura de clase)", reading: true },
  GonzalezCano: { s: "González Cano", a: "González Cano, P.", y: "s.f.", t: "Inteligencia artificial y pensamiento crítico en la educación superior", j: "Lectura de clase", reading: true },
  Lorenzo2026: { s: "Lorenzo et al., 2026", a: "Lorenzo, J. J., Fernández Sánchez, A., & Fernández Menor, I.", y: "2026", t: "Usar la IA sin entenderla: ¿qué consecuencias tiene para los estudiantes?", j: "Lectura de clase", reading: true },

  Abbas2024: { s: "Abbas et al., 2024", a: "Abbas, M., Jam, F. A., & Khan, T. I.", y: "2024", t: "Is it harmful or helpful? Examining the causes and consequences of generative AI usage among university students", j: "Int. J. of Educational Technology in Higher Education, 21, 10", doi: "10.1186/s41239-024-00444-7" },
  AITutor2024: { s: "AI Tutoring, 2024", a: "(Sin autor)", y: "2024", t: "AI Tutoring Outperforms Active Learning", j: "Research Square", doi: "10.21203/rs.3.rs-4243877/v1" },
  Agarwal2025: { s: "Agarwal et al., 2025", a: "Agarwal, D., Naaman, M., & Vashistha, A.", y: "2025", t: "AI Suggestions Homogenize Writing Toward Western Styles and Diminish Cultural Nuances", j: "CHI Conference on Human Factors in Computing Systems", doi: "10.1145/3706598.3713564" },
  An2026: { s: "An et al., 2026", a: "An, C., Lu, K., & Yang, J.", y: "2026", t: "The dependency trap: a systematic review of the contributing factors and consequences of student over-reliance on generative AI in higher education", j: "Humanities and Social Sciences Communications, 13, 1604", doi: "10.1057/s41599-026-08959-2" },
  Anwar2025: { s: "Anwar, 2025", a: "Anwar, N.", y: "2025", t: "The Use of Generative Artificial Intelligence to Develop Student Research, Critical Thinking, and Problem-Solving Skills", j: "Trends in Higher Education, 4, 34", doi: "10.3390/higheredu4030034" },
  Balart2026: { s: "Balart et al., 2026", a: "Balart, T., Díaz, B., & Shryock, K. J.", y: "2026", t: "A Systematic Literature Review on the Pedagogical Implications and Impact of GenAI on Students' Critical Thinking", j: "Algorithms, 19, 179", doi: "10.3390/a19030179" },
  BaltaSalvador2025: { s: "Baltà-Salvador et al., 2025", a: "Baltà-Salvador, R., Brasó-Vives, E., & Peña, M.", y: "2025", t: "Evaluating AI-assisted creative ideation: A crossover study in higher education", j: "Thinking Skills and Creativity, 59, 101958", doi: "10.1016/j.tsc.2025.101958" },
  Barcaui2025: { s: "Barcauí, 2025", a: "Barcauí, A.", y: "2025", t: "ChatGPT as a cognitive crutch: Evidence from a randomized controlled trial on knowledge retention", j: "Social Sciences & Humanities Open, 12, 102287", doi: "10.1016/j.ssaho.2025.102287" },
  Bassner2025: { s: "Bassner et al., 2025", a: "Bassner, P., Lenk-Ostendorf, B., Beinstingel, R., Wasner, T., & Krusche, S.", y: "2025", t: "Less stress, better scores, same learning: The dissociation of performance and learning in AI-supported programming education", j: "Computers and Education: Artificial Intelligence, 10, 100537", doi: "10.1016/j.caeai.2025.100537" },
  Bastani2025: { s: "Bastani et al., 2025", a: "Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö., & Mariman, R.", y: "2025", t: "Generative AI without guardrails can harm learning: Evidence from high school mathematics", j: "PNAS, 122, e2422633122", doi: "10.1073/pnas.2422633122" },
  Bendl2026: { s: "Bendl et al., 2026", a: "Bendl, T., Krajňáková, L., Storrøsæter, H., Drápela, E., & Hanuš, M.", y: "2026", t: "Dual Nature of GenAI: Catalyst or Barrier for Critical Thinking and Problem-Solving Skills? A Systematic Review", j: "Journal of Information Technology Education: Research, 25, 30", doi: "10.28945/5834" },
  Bower2024: { s: "Bower et al., 2024", a: "Bower, M., Torrington, J., Lai, J. W. M., Petocz, P., & Alfano, M.", y: "2024", t: "How should we change teaching and assessment in response to increasingly powerful generative Artificial Intelligence?", j: "Education and Information Technologies, 29, 15403–15439", doi: "10.1007/s10639-023-12405-0" },
  Brender2026: { s: "Brender et al., 2026", a: "Brender, J., El-Hamamsy, L., Uittenhove, K. L., et al.", y: "2026", t: "Reflective Dialogue or Prompt Refinement? Effects of Tutor Scaffolding on Students' Independent LLM Use for Programming", j: "Lecture Notes in Computer Science, 546–561", doi: "10.1007/978-3-032-29763-1_37" },
  Burner2025: { s: "Burner et al., 2025", a: "Burner, T., Lindvig, Y., & Wærness, J. I.", y: "2025", t: "\"We Should Not Be Like a Dinosaur\" — Using AI Technologies to Provide Formative Feedback to Students", j: "Education Sciences, 15, 58", doi: "10.3390/educsci15010058" },
  Celik2022: { s: "Çelik et al., 2022", a: "Çelik, İ., Dindar, M., Muukkonen, H., & Järvelä, S.", y: "2022", t: "The Promises and Challenges of Artificial Intelligence for Teachers: a Systematic Review of Research", j: "TechTrends, 66, 616–630", doi: "10.1007/s11528-022-00715-y" },
  Chaka2024: { s: "Chaka, 2024", a: "Chaka, C.", y: "2024", t: "Accuracy pecking order – How 30 AI detectors stack up in detecting generative AI content in university English L1 and L2 student essays", j: "Journal of Applied Learning & Teaching, 7", doi: "10.37074/jalt.2024.7.1.33" },
  Ciampa2024: { s: "Ciampa et al., 2024", a: "Ciampa, K., Wolfe, Z. M., & Hensley, M.", y: "2024", t: "From entry to transformation: exploring AI integration in teachers' K–12 assessment practices", j: "Technology, Pedagogy and Education, 34, 141–160", doi: "10.1080/1475939x.2024.2413378" },
  ContractorReyes2026: { s: "Contractor & Reyes, 2026", a: "Contractor, Z., & Reyes, G.", y: "2026", t: "Experimental Evidence on the Learning Impact of Generative AI", j: "arXiv (preprint)", doi: "10.48550/arxiv.2607.08849" },
  DeLaPuente2024: { s: "De La Puente Pacheco et al., 2024", a: "De La Puente Pacheco, M. A., Torres, J., Troncoso, A. L. B., et al.", y: "2024", t: "Investigating the use of ChatGPT as a tool for enhancing critical thinking and argumentation skills in international relations debates", j: "Smart Learning Environments, 11, 55", doi: "10.1186/s40561-024-00347-0" },
  DeRooij2026: { s: "De Rooij & Biskjær, 2026", a: "De Rooij, A., & Biskjær, M. M.", y: "2026", t: "Does generative AI make us think alike? A systematic review and meta-analysis of homogenisation effects in human–AI co-creation", j: "Behaviour and Information Technology", doi: "10.1080/0144929x.2026.2726451" },
  DellAcqua2026: { s: "Dell'Acqua et al., 2026", a: "Dell'Acqua, F., McFowland, E., Mollick, E., et al.", y: "2026", t: "Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of AI on Knowledge Worker Productivity and Quality", j: "Organization Science, 37, 403–423", doi: "10.1287/orsc.2025.21838" },
  Dibek2024: { s: "Dibek et al., 2024", a: "Dibek, M. İ., Kürşad, M. Ş., & Erdoğan, T.", y: "2024", t: "Influence of artificial intelligence tools on higher order thinking skills: a meta-analysis", j: "Interactive Learning Environments, 33, 2216–2238", doi: "10.1080/10494820.2024.2402028" },
  FajardoRamos2025: { s: "Fajardo-Ramos et al., 2025", a: "Fajardo-Ramos, D. C., Chiappe, A., & Mella-Norambuena, J.", y: "2025", t: "Human-in-the-loop assessment with AI: implications for teacher education in Ibero-American universities", j: "Frontiers in Education, 10, 1710992", doi: "10.3389/feduc.2025.1710992" },
  Fan2024: { s: "Fan et al., 2024", a: "Fan, Y., Tang, L., Le, H., et al., & Gašević, D.", y: "2024", t: "Beware of metacognitive laziness: Effects of generative AI on learning motivation, processes, and performance", j: "British Journal of Educational Technology, 56, 489–530", doi: "10.1111/bjet.13544" },
  Furze2024: { s: "Furze et al., 2024", a: "Furze, L., Perkins, M., Roe, J., & MacVaugh, J. A.", y: "2024", t: "The AI Assessment Scale (AIAS) in action: A pilot implementation of GenAI-supported assessment", j: "Australasian Journal of Educational Technology", doi: "10.14742/ajet.9434" },
  GarciaLopez2025: { s: "García-López & Trujillo Liñán, 2025", a: "García-López, I. M., & Trujillo Liñán, L.", y: "2025", t: "Ethical and regulatory challenges of Generative AI in education: a systematic review", j: "Frontiers in Education, 10, 1565938", doi: "10.3389/feduc.2025.1565938" },
  GarciaVarela2025: { s: "García-Varela et al., 2025", a: "García-Varela, F., Nussbaum, M., Mendoza, M., Martínez, C., & Bekerman, Z.", y: "2025", t: "ChatGPT as a Stable and Fair Tool for Automated Essay Scoring", j: "Education Sciences, 15, 946", doi: "10.3390/educsci15080946" },
  Gerlich2025: { s: "Gerlich, 2025", a: "Gerlich, M.", y: "2025", t: "AI Tools in Society: Impacts on Cognitive Offloading and the Future of Critical Thinking", j: "Societies, 15, 6", doi: "10.3390/soc15010006" },
  Habib2023: { s: "Habib et al., 2023", a: "Habib, S., Vogel, T., Anli, X., & Thorne, E.", y: "2023", t: "How does generative artificial intelligence impact student creativity?", j: "Journal of Creativity, 34, 100072", doi: "10.1016/j.yjoc.2023.100072" },
  He2026: { s: "He et al., 2026", a: "He, X., Li, S., Cha, R., et al.", y: "2026", t: "Artificial intelligence dependency in college students: a critical narrative review", j: "Frontiers in Psychology, 17, 1808268", doi: "10.3389/fpsyg.2026.1808268" },
  Helal2025: { s: "Helal et al., 2025", a: "Helal, M. Y. I., Elgendy, I. A., Albashrawi, M. A., et al.", y: "2025", t: "The impact of generative AI on critical thinking skills: a systematic review, conceptual framework and future research directions", j: "Information Discovery and Delivery, 54, 690–704", doi: "10.1108/idd-05-2025-0125" },
  Hong2025: { s: "Hong et al., 2025", a: "Hong, H., Vate-U-Lan, P., & Viriyavejakul, C.", y: "2025", t: "Cognitive Offload Instruction with Generative AI: A Quasi-Experimental Study on Critical Thinking Gains in English Writing", j: "Forum for Linguistic Studies, 7", doi: "10.30564/fls.v7i7.10072" },
  Hugerth2025: { s: "Hugerth & Hugerth, 2025", a: "Hugerth, M. W., & Hugerth, L. W.", y: "2025", t: "Seeking knowledge or efficiency: Profiling students' AI-use through survey-based latent class analysis", j: "Computers and Education: Artificial Intelligence, 10, 100531", doi: "10.1016/j.caeai.2025.100531" },
  Inoshita2026: { s: "Inoshita et al., 2026", a: "Inoshita, K., Omura, M., Yamanaka, T., Maeda, G., & Tsuji, K.", y: "2026", t: "Does AI Homogenize Student Thinking? A Multi-Dimensional Analysis of Structural Convergence in AI-Augmented Essays", j: "arXiv (preprint)", doi: "10.48550/arxiv.2603.21228" },
  Jin2026: { s: "Jin et al., 2026", a: "Jin, H., Peng, W., Han, J., Liao, V. Q., & Wang, X.", y: "2026", t: "HelpCoach: Scaffolding Targeted AI Help-Seeking During Problem-Solving", j: "arXiv (preprint)", doi: "10.48550/arxiv.2609.28918" },
  Joel2025: { s: "Joel et al., 2025", a: "Joel, B., Rush, N., Barnes, E. A., & Rein, D.", y: "2025", t: "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity", j: "arXiv (preprint)", doi: "10.48550/arxiv.2507.09089" },
  Jukiewicz2026: { s: "Jukiewicz & Wyrwa, 2026", a: "Jukiewicz, M., & Wyrwa, M.", y: "2026", t: "Can ChatGPT Replace the Teacher in Assessment? A Review of Research on the Use of LLMs in Grading and Providing Feedback", j: "Applied Sciences, 16, 680", doi: "10.3390/app16020680" },
  Khlaif2025: { s: "Khlaif et al., 2025", a: "Khlaif, Z. N., Alkouk, W. A., Salama, N., & Eideh, B. A.", y: "2025", t: "Redesigning Assessments for AI-Enhanced Learning: A Framework for Educators in the Generative AI Era", j: "Education Sciences, 15, 174", doi: "10.3390/educsci15020174" },
  Kofinas2025: { s: "Kofinas et al., 2025", a: "Kofinas, A., Tsay, C. H., & Pike, D.", y: "2025", t: "The impact of generative AI on academic integrity of authentic assessments within a higher education context", j: "British Journal of Educational Technology, 56, 2522–2549", doi: "10.1111/bjet.13585" },
  Kosmyna2025: { s: "Kosmyna et al., 2025", a: "Kosmyna, N., Hauptmann, E., Yuan, Y., et al., & Maes, P.", y: "2025", t: "Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task", j: "arXiv (preprint)", doi: "10.48550/arxiv.2506.08872" },
  Kovari2026: { s: "Kővári, 2026", a: "Kővári, A.", y: "2026", t: "Generative AI, Performance, and Learning: A Framework for Comparing Interventions Across Assessment Regimes", j: "Computers, 15, 633", doi: "10.3390/computers15090633" },
  Le2024: { s: "Le, 2024", a: "Le, C. X.", y: "2024", t: "Assessment Reform in Higher Education: An Ethical Approach to Harness the Power of Generative AI", j: "Education Research and Perspectives, 156–185", doi: "10.70953/erpv51.2412007" },
  LiS2025: { s: "Li et al., 2025", a: "Li, S., Liu, J., & Dong, Q.", y: "2025", t: "Generative AI-supported programming education: Effects on learning performance, self-efficacy and processes", j: "Australasian Journal of Educational Technology", doi: "10.14742/ajet.9932" },
  LiS2026: { s: "Li et al., 2026", a: "Li, S., Tian, J., Chen, M., & Wang, Z.", y: "2026", t: "Enhancing or Hindering? The Moderating Role of Self-Regulated Learning in the Relationship Between GenAI Usage and Higher-Order Thinking Skills", j: "Journal of Intelligence, 14, 208", doi: "10.3390/jintelligence14090208" },
  Liao2024: { s: "Liao et al., 2024", a: "Liao, J., Zhong, L., Zhe, L., Xu, H., Liu, M., & Xie, T.", y: "2024", t: "Scaffolding Computational Thinking With ChatGPT", j: "IEEE Transactions on Learning Technologies, 17, 1628–1642", doi: "10.1109/tlt.2024.3392896" },
  LiangJ2025: { s: "Liang et al., 2025", a: "Liang, J., Stephens, J. M., & Brown, G.", y: "2025", t: "A systematic review of the early impact of artificial intelligence on higher education curriculum, instruction, and assessment", j: "Frontiers in Education, 10, 1522841", doi: "10.3389/feduc.2025.1522841" },
  LiangWu2024: { s: "Liang & Wu, 2024", a: "Liang, W., & Wu, Y.", y: "2024", t: "Exploring the use of ChatGPT to foster EFL learners' critical thinking skills from a post-humanist perspective", j: "Thinking Skills and Creativity, 54, 101645", doi: "10.1016/j.tsc.2024.101645" },
  Lintner2026: { s: "Lintner et al., 2026", a: "Lintner, T., Juhaňák, L., Žáková, M., Plch, L., & Ropovik, I.", y: "2026", t: "Generative AI use and academic achievement: a cross-sectional study of Czech seventh-grade students", j: "Education and Information Technologies, 31, 4829–4848", doi: "10.1007/s10639-026-14002-3" },
  LiuD2026: { s: "Liu et al., 2026", a: "Liu, D., Fan, G. F., & Pan, L.", y: "2026", t: "Tool, tutor, or crutch?: A grounded theory of cognitive scaffolding and offloading in AI-assisted programming education", j: "International Journal of STEM Education, 13, 10", doi: "10.1186/s40594-025-00592-w" },
  LiuG2026: { s: "Liu et al., 2026", a: "Liu, G., Christian, B., Dumbalska, T., Bakker, M. A., & Dubey, R.", y: "2026", t: "AI Assistance Reduces Persistence and Hurts Independent Performance", j: "arXiv (preprint)", doi: "10.48550/arxiv.2604.04721" },
  LiuX2025: { s: "Liu et al., 2025", a: "Liu, X., Guo, B., He, W., & Hu, X.", y: "2025", t: "Effects of Generative AI on K-12 and Higher Education Students' Learning Outcomes: A Meta-Analysis", j: "Journal of Educational Computing Research, 63, 1249–1291", doi: "10.1177/07356331251329185" },
  Maier2026: { s: "Maier et al., 2026", a: "Maier, S., Schneider, M., & Feuerriegel, S.", y: "2026", t: "Partnering with Generative AI: Experimental Evaluation of Model-Led and Human-Led Interaction in Human-AI Co-Creation", j: "CHI Conference on Human Factors in Computing Systems", doi: "10.1145/3772318.3791185" },
  Makransky2025: { s: "Makransky et al., 2025", a: "Makransky, G., Shiwalia, B. M., Herlau, T., & Blurton, S. P.", y: "2025", t: "Beyond the \"Wow\" Factor: Using Generative AI for Increasing Generative Sense-Making", j: "Educational Psychology Review, 37, 60", doi: "10.1007/s10648-025-10039-x" },
  Malik2026: { s: "Malik et al., 2026", a: "Malik, M. A., Lince, R., & Husnaeni, H.", y: "2026", t: "A Polya-Aligned Prompting Protocol for ChatGPT Scaffolding: Evidence from Eighth-Grade Problem Solving", j: "Int. J. of Environment, Engineering and Education, 8, 35–50", doi: "10.55151/ijeedu.v8i1.331" },
  McKinley2026: { s: "McKinley, 2026", a: "McKinley, J.", y: "2026", t: "Beyond Polishing: The Compounding Dynamic of GenAI in Academic Writing", j: "Digital Studies in Language and Literature, 3, 50–67", doi: "10.1515/dsll-2025-0016" },
  Melanou2026: { s: "Melanou & Beege, 2026", a: "Melanou, C., & Beege, M.", y: "2026", t: "Scaffolding Generative AI as a Tutor: A Quasi-Experimental Study of Learning Outcomes and Motivational, Cognitive and Metacognitive Processes", j: "Education Sciences, 16, 651", doi: "10.3390/educsci16040651" },
  Ming2026: { s: "Ming & Li, 2026", a: "Ming, W., & Li, Q.", y: "2026", t: "From cognitive offloading to algorithmic discernment: a grounded theory inquiry into generative AI's shifting impact on university students' critical thinking", j: "Interactive Technology and Smart Education, 23, 682–704", doi: "10.1108/itse-05-2026-0199" },
  Morales2026: { s: "Morales, 2026", a: "Morales, C.", y: "2026", t: "Retrieval Interruption Framework: AI-Assisted Cognition and Retrieval-Dependent Learning in Higher Education", j: "Education Sciences, 16, 1179", doi: "10.3390/educsci16081179" },
  Nakamura2026: { s: "Nakamura, 2026", a: "Nakamura, D.", y: "2026", t: "Augmentation or Erosion? Regulating Cognitive Offloading in Generative AI-Supported STEM Learning", j: "Educational Psychology Review, 38, 124", doi: "10.1007/s10648-026-10224-6" },
  Namaziandost2026: { s: "Namaziandost & Teng, 2026", a: "Namaziandost, E., & Teng, M. F.", y: "2026", t: "AI-Supported Socratic Dialogue Agents vs. Generic AI Chatbots for Intermediate EFL Learners' Critical Thinking, Epistemic Beliefs, and Argumentation", j: "International Journal of Applied Linguistics", doi: "10.1111/ijal.70268" },
  Nasr2025: { s: "Nasr et al., 2025", a: "Nasr, N. R., Tu, C., Werner, J., Bauer, T., Yen, C., & Sujo-Montes, L. E.", y: "2025", t: "Exploring the Impact of Generative AI ChatGPT on Critical Thinking in Higher Education: Passive AI-Directed Use or Human–AI Supported Collaboration?", j: "Education Sciences, 15, 1198", doi: "10.3390/educsci15091198" },
  Ncube2025: { s: "Ncube et al., 2025", a: "Ncube, P. D. N., Dzvapatsva, G. P., Matobobo, C., & Ranga, M. M.", y: "2025", t: "Redefining student assessment in AI-infused learning environments: a systematic review of challenges and strategies for academic integrity", j: "AI and Ethics, 6, 68", doi: "10.1007/s43681-025-00871-w" },
  Niklas2025: { s: "Niklas et al., 2025", a: "Niklas, H., Sebastian, M., & Feuerriegel, S.", y: "2025", t: "Generative AI and Creativity: A Systematic Literature Review and Meta-Analysis", j: "arXiv (preprint)", doi: "10.48550/arxiv.2505.17241" },
  Pallant2025: { s: "Pallant et al., 2025", a: "Pallant, J. L., Blijlevens, J., Campbell, A. D., & Jopp, R.", y: "2025", t: "Mastering knowledge: the impact of generative AI on student learning outcomes", j: "Studies in Higher Education, 51, 714–735", doi: "10.1080/03075079.2025.2487570" },
  Pardos2024: { s: "Pardos & Bhandari, 2024", a: "Pardos, Z. A., & Bhandari, S.", y: "2024", t: "ChatGPT-generated help produces learning gains equivalent to human tutor-authored help on mathematics skills", j: "PLoS ONE, 19, e0304013", doi: "10.1371/journal.pone.0304013" },
  Perkins2024AIAS: { s: "Perkins et al., 2024a", a: "Perkins, M., Furze, L., Roe, J., & MacVaugh, J. A.", y: "2024", t: "The Artificial Intelligence Assessment Scale (AIAS): A Framework for Ethical Integration of Generative AI in Educational Assessment", j: "Journal of University Teaching and Learning Practice, 21", doi: "10.53761/q3azde36" },
  Perkins2024Det: { s: "Perkins et al., 2024b", a: "Perkins, M., Roe, J., Vu, B. H., Postma, D., Hickerson, D., McGaughran, J., & Khuat, H. Q.", y: "2024", t: "Simple techniques to bypass GenAI text detectors: implications for inclusive education", j: "Int. J. of Educational Technology in Higher Education, 21, 53", doi: "10.1186/s41239-024-00487-w" },
  Raitskaya2025: { s: "Raitskaya & Tikhonova, 2025", a: "Raitskaya, L., & Tikhonova, E. V.", y: "2025", t: "Enhancing Critical Thinking Skills in ChatGPT-Human Interaction: A Scoping Review", j: "Journal of Language and Education, 11, 5–19", doi: "10.17323/jle.2025.27387" },
  Roe2026: { s: "Roe et al., 2026", a: "Roe, J., Perkins, M., & Ruelle, D.", y: "2026", t: "Is GenAI the Future of Feedback? Understanding Student and Staff Perspectives on AI in Assessment", j: "Intelligent Technologies in Education, 1", doi: "10.53761/ited/1.7" },
  Roll2014: { s: "Roll et al., 2014", a: "Roll, I., Baker, R. S., Aleven, V., & Koedinger, K. R.", y: "2014", t: "On the Benefits of Seeking (and Avoiding) Help in Online Problem-Solving Environments", j: "Journal of the Learning Sciences, 23, 537–560", doi: "10.1080/10508406.2014.883977" },
  RomeoConti2025: { s: "Romeo & Conti, 2025", a: "Romeo, G., & Conti, D.", y: "2025", t: "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI", j: "AI & Society, 41, 259–278", doi: "10.1007/s00146-025-02422-7" },
  Rotter2026: { s: "Rotter et al., 2026", a: "Rotter, J., Montobbio, P. B. I., & Hernández-Leo, D.", y: "2026", t: "Access Timing as Scaffolding: A Reinforcement Learning Approach to GenAI in Education", j: "arXiv (preprint)", doi: "10.48550/arxiv.2605.15850" },
  Sardi2025: { s: "Sardi et al., 2025", a: "Sardi, J., Darmansyah, D., Candra, O., et al.", y: "2025", t: "How Generative AI Influences Students' Self-Regulated Learning and Critical Thinking Skills? A Systematic Review", j: "International Journal of Engineering Pedagogy, 15, 94–108", doi: "10.3991/ijep.v15i1.53379" },
  Sessler2025: { s: "Seßler et al., 2025", a: "Seßler, K., Fürstenberg, M., Bühler, B., & Kasneci, E.", y: "2025", t: "Can AI grade your essays? A comparative analysis of large language models and teacher ratings in multidimensional essay scoring", j: "LAK Conference, 462–472", doi: "10.1145/3706468.3706527" },
  Seung2026: { s: "Seung & Basham, 2026", a: "Seung, Y., & Basham, J. D.", y: "2026", t: "Cognitive Offloading in the Age of Generative AI: What Does It Mean for Students With Learning Disabilities?", j: "Learning Disability Quarterly, 49, 121–133", doi: "10.1177/07319487261439132" },
  ShenTamkin2026: { s: "Shen & Tamkin, 2026", a: "Shen, J. H., & Tamkin, A.", y: "2026", t: "How AI Impacts Skill Formation", j: "arXiv (preprint)", doi: "10.48550/arxiv.2601.20245" },
  Shepherd2026: { s: "Shepherd, 2026", a: "Shepherd, N. J.", y: "2026", t: "Against Prohibition: Generative AI, Disabled Students, and the Case for Critically Governed Inclusion in Higher Education", j: "International Social Sciences and Education Journal, 4, 30–38", doi: "10.61424/issej.v4i3.963" },
  ShiAryadoust2024: { s: "Shi & Aryadoust, 2024", a: "Shi, H., & Aryadoust, V.", y: "2024", t: "A systematic review of AI-based automated written feedback research", j: "ReCALL, 36, 187–209", doi: "10.1017/s0958344023000265" },
  SinhaKapur2021: { s: "Sinha & Kapur, 2021", a: "Sinha, T., & Kapur, M.", y: "2021", t: "When Problem Solving Followed by Instruction Works: Evidence for Productive Failure", j: "Review of Educational Research, 91, 761–798", doi: "10.3102/00346543211019105" },
  Smolansky2023: { s: "Smolansky et al., 2023", a: "Smolansky, A., Cram, A., Raduescu, C., Zeivots, S., Huber, E., & Kizilcec, R. F.", y: "2023", t: "Educator and Student Perspectives on the Impact of Generative AI on Assessments in Higher Education", j: "ACM Learning @ Scale, 378–382", doi: "10.1145/3573051.3596191" },
  Sourati2026: { s: "Sourati et al., 2026", a: "Sourati, Z., Ziabari, A. S., & Dehghani, M.", y: "2026", t: "The homogenizing effect of large language models on human expression and thought", j: "Trends in Cognitive Sciences, 30, 805–816", doi: "10.1016/j.tics.2026.01.003" },
  Stadler2024: { s: "Stadler et al., 2024", a: "Stadler, M. J., Bannert, M., & Sailer, M.", y: "2024", t: "Cognitive ease at a cost: LLMs reduce mental effort but compromise depth in student scientific inquiry", j: "Computers in Human Behavior, 160, 108386", doi: "10.1016/j.chb.2024.108386" },
  Sun2026: { s: "Sun et al., 2026", a: "Sun, D., Zheng, Y., Xu, J., & Yang, Z.", y: "2026", t: "When Generative AI Meets Socratic Method: Investigating Programming Learning Dynamics", j: "Journal of Computer Assisted Learning, 42, e70210", doi: "10.1002/jcal.70210" },
  Tao2024: { s: "Tao et al., 2024", a: "Tao, Y., Viberg, O., Baker, R. S., & Kizilcec, R. F.", y: "2024", t: "Cultural bias and cultural alignment of large language models", j: "PNAS Nexus, 3, pgae346", doi: "10.1093/pnasnexus/pgae346" },
  Tekir2026: { s: "Tekır, 2026", a: "Tekır, S.", y: "2026", t: "Generative AI use in EFL writing: associations with originality, critical reasoning, and metacognitive engagement in a Turkish higher education context", j: "Computer Assisted Language Learning, 39, 1231–1252", doi: "10.1080/09588221.2026.2617399" },
  Tsakalerou2026: { s: "Tsakalerou et al., 2026", a: "Tsakalerou, M., Akhmadi, S., Balgynbayeva, A., & Kumisbek, Y.", y: "2026", t: "AI-assisted design synthesis and human creativity in engineering education", j: "Frontiers in Artificial Intelligence, 9, 1714523", doi: "10.3389/frai.2026.1714523" },
  Usher2025: { s: "Usher, 2025", a: "Usher, M.", y: "2025", t: "Generative AI vs. instructor vs. peer assessments: a comparison of grading and feedback in higher education", j: "Assessment & Evaluation in Higher Education, 50, 912–927", doi: "10.1080/02602938.2025.2487495" },
  Wang2026: { s: "Wang et al., 2026", a: "Wang, G., Wang, W., Yang, D., & Ren, J.", y: "2026", t: "Generative AI, Cognitive Offloading, and Learner Agency in Higher Education: A Scoping Review", j: "Behavioral Sciences, 16, 1150", doi: "10.3390/bs16071150" },
  WangH2024: { s: "Wang et al., 2024a", a: "Wang, H., Dang, A., Wu, Z., & Mac, S.", y: "2024", t: "Generative AI in higher education: Seeing ChatGPT through universities' policies, resources, and guidelines", j: "Computers and Education: Artificial Intelligence, 7, 100326", doi: "10.1016/j.caeai.2024.100326" },
  WangN2024: { s: "Wang et al., 2024b", a: "Wang, N., Wang, X., & Su, Y.-S.", y: "2024", t: "Critical analysis of the technological affordances, challenges and future directions of Generative AI in education: a systematic review", j: "Asia Pacific Journal of Education, 44, 139–155", doi: "10.1080/02188791.2024.2305156" },
  Weng2024: { s: "Weng et al., 2024", a: "Weng, X., Xia, Q., Gu, M. M., Rajaram, K., & Chiu, T. K. F.", y: "2024", t: "Assessment and learning outcomes for generative AI in higher education: A scoping review on current research status and trends", j: "Australasian Journal of Educational Technology", doi: "10.14742/ajet.9540" },
  WilliamsCeci2026: { s: "Williams-Ceci et al., 2026", a: "Williams-Ceci, S., Jakesch, M., Bhat, A., Kadoma, K., Zalmanson, L., & Naaman, M.", y: "2026", t: "Biased AI writing assistants shift users' attitudes on societal issues", j: "Science Advances, 12, eadw5578", doi: "10.1126/sciadv.adw5578" },
  Wu2026: { s: "Wu et al., 2026", a: "Wu, X., Zhu, P., Zhang, J., Yin, M., & Wang, Y.", y: "2026", t: "ChatGPT's impact on student learning outcomes: a meta-analysis of 35 experimental studies", j: "Humanities and Social Sciences Communications, 13, 684", doi: "10.1057/s41599-026-07019-z" },
  Xu2025: { s: "Xu et al., 2025", a: "Xu, X., Qiao, L., Cheng, N., Liu, H., & Zhao, W.", y: "2025", t: "Enhancing self-regulated learning and learning experience in generative AI environments: The critical role of metacognitive support", j: "British Journal of Educational Technology, 56, 1842–1863", doi: "10.1111/bjet.13599" },
  Yan2024: { s: "Yan et al., 2024", a: "Yan, L., Greiff, S., Teuber, Z., & Gašević, D.", y: "2024", t: "Promises and challenges of generative artificial intelligence for human learning", j: "Nature Human Behaviour, 8, 1839–1850", doi: "10.1038/s41562-024-02004-5" },
  Yan2025: { s: "Yan et al., 2025", a: "Yan, L., Greiff, S., Lodge, J. M., & Gašević, D.", y: "2025", t: "Distinguishing performance gains from learning when using generative AI", j: "Nature Reviews Psychology, 4, 435–436", doi: "10.1038/s44159-025-00467-5" },
  Zacharis2025: { s: "Zacharis & Papadakis, 2025", a: "Zacharis, G., & Papadakis, S.", y: "2025", t: "Can AI Grade Like a Human? Validity, Reliability, and Fairness in University Coursework Assessment", j: "Educational Process International Journal, 19", doi: "10.22521/edupij.2025.19.591" },
  Zhai2024: { s: "Zhai et al., 2024", a: "Zhai, C., Wibowo, S., & Li, L. D.", y: "2024", t: "The effects of over-reliance on AI dialogue systems on students' cognitive abilities: a systematic review", j: "Smart Learning Environments, 11, 28", doi: "10.1186/s40561-024-00316-7" },
  Zhao2025: { s: "Zhao et al., 2025", a: "Zhao, Y., Yue, Y., Sun, Z., Jiang, Q., & Li, G.", y: "2025", t: "Does Generative AI Improve Students' Higher-Order Thinking? A Meta-Analysis Based on 29 Experiments and Quasi-Experiments", j: "Journal of Intelligence, 13, 160", doi: "10.3390/jintelligence13120160" },
  ZhuQ2026: { s: "Zhu et al., 2026", a: "Zhu, Q., Li, X., Dong, Y., Chang, P., & Fan, M.", y: "2026", t: "Not all cognitive offloading is equal: distinguishing dependent and autonomous offloading to generative AI", j: "Frontiers in Psychology, 17, 1878629", doi: "10.3389/fpsyg.2026.1878629" }
};
