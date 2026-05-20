// Data for the 12 essential slides
window.SLIDES_DATA = [
  {
    n: "01",
    title: "Portada",
    sub: "Primera impresión: nombre, equipo, propuesta en una línea.",
    objetivo: "Presentar el proyecto y generar una primera impresión profesional clara.",
    debeIncluir: [
      "Nombre del proyecto y logo",
      "Eslogan o frase corta",
      "Integrantes del equipo",
      "Carrera, materia o institución",
      "Fecha de presentación"
    ],
    ejemplo: "EcoTurnos — Turnos inteligentes para centros de salud. Reducimos esperas y mejoramos la atención de pacientes.",
    errores: [
      "Portada sobrecargada de elementos",
      "Logo pixelado o de baja calidad",
      "No explicar de qué trata el proyecto",
      "Usar tres o más tipografías distintas"
    ],
    mockup: "MOCK · Portada · Logo + nombre + tagline + equipo"
  },
  {
    n: "02",
    title: "Problema",
    sub: "Demostrar que existe una necesidad real, con evidencia y contexto.",
    objetivo: "Demostrar que existe una necesidad real, concreta y dolorosa para alguien.",
    debeIncluir: [
      "Qué problema detectamos exactamente",
      "Quién lo sufre y con qué frecuencia",
      "Qué consecuencias genera (tiempo, dinero, errores)",
      "Cómo se resuelve actualmente",
      "Por qué la solución actual no alcanza"
    ],
    ejemplo: "En muchas instituciones, los turnos se gestionan por WhatsApp, teléfono o planillas. Esto genera demoras, errores, pérdida de información y mala experiencia para el usuario.",
    errores: [
      "Hablar de la idea antes que del problema",
      "Decir “a todos les pasa”",
      "No mostrar evidencia ni datos",
      "Confundir el problema con la solución"
    ],
    mockup: "MOCK · Citas reales + foto del proceso manual"
  },
  {
    n: "03",
    title: "Usuario objetivo",
    sub: "Definir para quién se construye exactamente el software.",
    objetivo: "Definir con precisión a quién está dirigido el sistema y por qué.",
    debeIncluir: [
      "Perfil y rol del usuario",
      "Edad aproximada y contexto",
      "Necesidades concretas",
      "Dolores principales del día a día",
      "Dónde y cuándo usaría el sistema"
    ],
    ejemplo: "Secretarias de consultorios médicos que reciben muchos pedidos de turnos por día y necesitan organizar la agenda de manera rápida y sin errores.",
    errores: [
      "Decir que el software es “para todos”",
      "No diferenciar usuario de cliente que paga",
      "Ignorar el contexto real de uso",
      "Inventar un usuario que no fue entrevistado"
    ],
    mockup: "MOCK · User Persona · Foto + necesidades + frustraciones"
  },
  {
    n: "04",
    title: "Solución propuesta",
    sub: "Cómo el proyecto resuelve el problema, en una idea fuerza.",
    objetivo: "Explicar de manera simple cómo el proyecto resuelve el problema planteado.",
    debeIncluir: [
      "Qué hace el sistema en una frase",
      "Qué mejora frente a la situación actual",
      "Cuál es el beneficio principal medible",
      "Qué proceso simplifica concretamente"
    ],
    ejemplo: "EcoTurnos permite solicitar, confirmar y administrar turnos desde una plataforma web y móvil, reduciendo errores y mejorando la experiencia del paciente.",
    errores: [
      "Lenguaje demasiado técnico desde el inicio",
      "Listar funcionalidades sin mostrar valor",
      "No conectar solución con problema",
      "Vender “una idea” sin propuesta concreta"
    ],
    mockup: "MOCK · Antes / Después del flujo del usuario"
  },
  {
    n: "05",
    title: "Producto / Demo visual",
    sub: "Mostrar cómo se ve y funciona el software con capturas reales.",
    objetivo: "Mostrar visualmente el producto: pantallas, flujo y experiencia.",
    debeIncluir: [
      "Capturas o mockups de pantallas clave",
      "Flujo principal del usuario en 4–5 pasos",
      "Versión web y/o móvil",
      "Una funcionalidad destacada al detalle"
    ],
    ejemplo: "Usuario solicita turno → Sistema valida disponibilidad → Confirmación → Agenda del administrador → Recordatorio automático.",
    errores: [
      "Mostrar 20 pantallas seguidas",
      "No explicar qué se está viendo",
      "Capturas desordenadas o de baja calidad",
      "Dedicar demasiado tiempo a detalles técnicos"
    ],
    mockup: "MOCK · Laptop + mobile con pantallas reales del MVP"
  },
  {
    n: "06",
    title: "Funcionalidades",
    sub: "Resumir lo que el sistema sabe hacer en 4–6 capacidades clave.",
    objetivo: "Comunicar qué puede hacer el sistema, priorizando lo más valioso.",
    debeIncluir: [
      "Entre 4 y 6 funcionalidades centrales",
      "Cada una con un ícono y una línea de copy",
      "Diferenciar features esenciales de futuras",
      "Conectar cada feature con un dolor del usuario"
    ],
    ejemplo: "Gestión de usuarios · Alta y administración de turnos · Panel admin · Notificaciones automáticas · Reportes · Historial de actividad.",
    errores: [
      "Listar 20 funcionalidades sin orden",
      "Mezclar features grandes con detalles menores",
      "No priorizar lo que más se usa",
      "Sumar features que nunca se construirán"
    ],
    mockup: "MOCK · Grilla de 6 cards con íconos + título + descripción"
  },
  {
    n: "07",
    title: "Mercado y oportunidad",
    sub: "El contexto real donde el proyecto tiene sentido.",
    objetivo: "Mostrar que el proyecto se inserta en una oportunidad real y verificable.",
    debeIncluir: [
      "Dónde podría usarse el sistema",
      "Qué tipo de organizaciones lo necesitarían",
      "Cuántos usuarios potenciales hay",
      "Qué tendencias del mercado lo favorecen"
    ],
    ejemplo: "Cada vez más pequeñas instituciones buscan digitalizar procesos que aún gestionan en papel, Excel, WhatsApp o llamadas telefónicas.",
    errores: [
      "Inventar números sin fundamento",
      "No explicar el contexto local",
      "Usar estadísticas sin fuente",
      "Confundir “mercado total” con “3 clientes conocidos”"
    ],
    mockup: "MOCK · Mapa de mercado o ecosistema de clientes"
  },
  {
    n: "08",
    title: "Modelo de negocio",
    sub: "Cómo se sostiene económicamente el proyecto.",
    objetivo: "Explicar cómo el proyecto generaría ingresos y se mantendría en el tiempo.",
    debeIncluir: [
      "Tipo de modelo (suscripción, licencia, freemium…)",
      "Quién paga y por qué pagaría",
      "Rango estimado de precios",
      "Costos principales a cubrir"
    ],
    ejemplo: "El sistema podría comercializarse como SaaS con planes mensuales según cantidad de usuarios, funcionalidades y soporte.",
    errores: [
      "Decir “será gratis” sin explicar sostenibilidad",
      "No contemplar costos operativos",
      "No definir quién paga vs quién usa",
      "Inventar precios sin referencia de mercado"
    ],
    mockup: "MOCK · Tabla de planes: Básico / Pro / Premium"
  },
  {
    n: "09",
    title: "Competencia y diferenciación",
    sub: "Qué alternativas existen y por qué somos distintos.",
    objetivo: "Analizar el panorama competitivo y mostrar la ventaja real.",
    debeIncluir: [
      "Competidores directos e indirectos",
      "Soluciones “de hecho” (Excel, WhatsApp)",
      "Diferencias clave en una matriz simple",
      "Una ventaja que sea difícil de copiar"
    ],
    ejemplo: "Muchos usuarios hoy resuelven el problema con WhatsApp, Excel o sistemas genéricos. Nos diferenciamos por estar especializados, ser simples y tener automatizaciones.",
    errores: [
      "Decir “no tenemos competencia”",
      "Hablar mal de otros productos",
      "No explicar la ventaja concreta",
      "Comparar sin criterios claros"
    ],
    mockup: "MOCK · Matriz comparativa con criterios"
  },
  {
    n: "10",
    title: "Tecnología utilizada",
    sub: "Mostrar capacidad técnica sin convertir el pitch en una clase.",
    objetivo: "Comunicar la solidez técnica sin entrar en una clase teórica.",
    debeIncluir: [
      "Frontend, backend, base de datos",
      "APIs y servicios externos clave",
      "IA si aplica, con caso concreto",
      "Seguridad básica y hosting"
    ],
    ejemplo: "El sistema usa frontend web, backend con API REST, base de datos relacional y autenticación. A futuro se integra con WhatsApp, mail y servicios de IA.",
    errores: [
      "Convertir el pitch en una clase técnica",
      "Mostrar código en pantalla",
      "Usar términos sin explicarlos",
      "No conectar tecnología con valor de negocio"
    ],
    mockup: "MOCK · Diagrama: Usuario → Frontend → API → DB → Servicios"
  },
  {
    n: "11",
    title: "Roadmap",
    sub: "Plan de ejecución realista por etapas.",
    objetivo: "Mostrar planificación realista del producto en etapas claras.",
    debeIncluir: [
      "Investigación y validación",
      "Diseño UX/UI",
      "Desarrollo del MVP",
      "Pruebas con usuarios y ajustes",
      "Presentación final y próximas mejoras"
    ],
    ejemplo: "Relevamiento (1 sem) → Prototipo (2 sem) → MVP (4 sem) → Testing (1 sem) → Presentación (1 sem).",
    errores: [
      "Prometer demasiado en muy poco tiempo",
      "No mostrar prioridades",
      "No diferenciar MVP de versión final",
      "No explicar los próximos pasos"
    ],
    mockup: "MOCK · Línea de tiempo horizontal con etapas"
  },
  {
    n: "12",
    title: "Equipo y cierre",
    sub: "Quiénes lo hacen posible y una idea fuerte para cerrar.",
    objetivo: "Mostrar al equipo, sus roles y cerrar con una idea memorable.",
    debeIncluir: [
      "Integrantes con foto o avatar",
      "Roles y responsabilidades claras",
      "Fortalezas del equipo",
      "Qué se necesita para seguir avanzando",
      "Una frase de cierre potente"
    ],
    ejemplo: "Somos un equipo de estudiantes de desarrollo de software que busca resolver un problema real con una solución simple, escalable y útil para organizaciones pequeñas.",
    errores: [
      "No explicar qué hizo cada integrante",
      "Cerrar sin una frase memorable",
      "Terminar diciendo “eso es todo”",
      "No invitar a hacer preguntas"
    ],
    mockup: "MOCK · Grilla de avatares + roles + cita de cierre"
  }
];

// Timeline data
window.TIMELINE_DATA = [
  { time: "0:00", dur: "30 s", title: "Apertura", obj: "Captar la atención", tip: "Empezá con una pregunta, un dato impactante o una mini historia. No te presentes leyendo el currículum del equipo." },
  { time: "0:30", dur: "1 min", title: "Problema", obj: "Explicar la necesidad real", tip: "Hacé sentir el dolor antes de hablar del producto. Si el problema no se entiende, nada de lo que sigue importa." },
  { time: "1:30", dur: "1 min", title: "Solución", obj: "Mostrar la propuesta de valor", tip: "Resumí la solución en una sola frase: “Hacemos X para Y porque Z”. Si no entra, todavía no la entendiste vos." },
  { time: "2:30", dur: "2 min", title: "Producto", obj: "Enseñar cómo funciona", tip: "Mostrá el flujo principal, no todas las pantallas. Tres clics que demuestren el valor valen más que diez ventanas explicadas." },
  { time: "4:30", dur: "1 min", title: "Mercado", obj: "Explicar para quién es", tip: "Dimensioná con datos creíbles. Mejor decir “500 consultorios en la región” verificable, que “millones de usuarios” inventado." },
  { time: "5:30", dur: "1 min", title: "Modelo", obj: "Mostrar viabilidad económica", tip: "Aclarálo simple: quién paga, cuánto y por qué. Si no podés explicarlo en 30 segundos, todavía no está claro." },
  { time: "6:30", dur: "1 min", title: "Diferenciación", obj: "Por qué somos mejores", tip: "Compará contra cómo lo resuelven hoy (Excel, WhatsApp), no solo contra otros sistemas. Esa es tu competencia real." },
  { time: "7:30", dur: "1 min", title: "Equipo + Roadmap", obj: "Capacidad de ejecución", tip: "Mostrá qué hizo cada uno y qué viene después. El jurado evalúa si pueden ejecutar, no solo si la idea es linda." },
  { time: "8:30", dur: "30 s", title: "Cierre", obj: "Dejar una idea fuerte", tip: "Cerrá con una frase memorable y un pedido claro. Nunca con “eso es todo, ¿preguntas?”." }
];

// MediTurnos example
window.EXAMPLE_DATA = [
  { n: "01", label: "Portada", title: "MediTurnos", subtitle: "Turnos médicos sin esperas, sin planillas, sin caos.", side: { obj: "Captar la atención y explicar el proyecto en una línea.", detail: "Logo + tagline claro. Sin texto de más. El nombre y la promesa tienen que quedar grabados antes del segundo 10." }},
  { n: "02", label: "Problema", title: "El 70% se gestiona por WhatsApp.", subtitle: "Demoras, errores, turnos perdidos y secretarias saturadas.", side: { obj: "Pintar la situación actual con evidencia.", detail: "Una frase, una cita y un dato. Evitar listas largas de “consecuencias”." }},
  { n: "03", label: "Usuario", title: "Marina, secretaria de consultorio.", subtitle: "Recibe 80 pedidos/día por WhatsApp, mail y teléfono.", side: { obj: "Dar cara y nombre al usuario.", detail: "Una persona de usuario con foto, contexto y dolor concreto. Mejor uno definido que tres genéricos." }},
  { n: "04", label: "Solución", title: "Una agenda que se ordena sola.", subtitle: "Solicitar, confirmar y administrar turnos desde un solo lugar.", side: { obj: "Solución en una frase fuerza.", detail: "Conectada directamente al problema mostrado en la slide anterior." }},
  { n: "05", label: "Producto", title: "Tres clics. Turno confirmado.", subtitle: "Pedido → validación → confirmación → recordatorio automático.", side: { obj: "Demo visual del flujo principal.", detail: "Capturas mobile + desktop. Idealmente un GIF corto del flujo real." }},
  { n: "06", label: "Funcionalidades", title: "Lo esencial, bien hecho.", subtitle: "Turnos · Usuarios · Notificaciones · Reportes · Historial · Panel admin.", side: { obj: "6 features clave con íconos.", detail: "Una línea por feature. Conectar cada una a un dolor del usuario." }},
  { n: "07", label: "Mercado", title: "+12.000 consultorios pequeños.", subtitle: "Profesionales independientes y clínicas chicas en la región.", side: { obj: "Tamaño verificable, no inflado.", detail: "Mejor un número creíble con fuente que un “mercado de millones” inventado." }},
  { n: "08", label: "Modelo", title: "SaaS · desde USD 19/mes.", subtitle: "Tres planes: Básico, Pro, Premium · pago por consultorio.", side: { obj: "Quién paga, cuánto y por qué.", detail: "Tabla simple. Mostrar costo + valor entregado. Cliente = consultorio, usuario = secretaria." }},
  { n: "09", label: "Competencia", title: "Especialistas, no genéricos.", subtitle: "Vs. Excel, WhatsApp y sistemas administrativos generales.", side: { obj: "Matriz contra alternativas reales.", detail: "Competidor real ≠ otro startup. Es lo que el usuario está usando hoy." }},
  { n: "10", label: "Tecnología", title: "Stack simple. Listo para escalar.", subtitle: "React + Node + PostgreSQL · API REST · auth · notificaciones.", side: { obj: "Capacidad técnica sin clase teórica.", detail: "Diagrama de bloques. No mostrar código. Mencionar IA solo si está en el roadmap concreto." }},
  { n: "11", label: "Roadmap", title: "MVP en 9 semanas.", subtitle: "Relevamiento · Prototipo · MVP · Testing · Presentación.", side: { obj: "Plan creíble y acotado.", detail: "Etapas con fechas. Diferenciar “lo que ya está” de “lo que viene”." }},
  { n: "12", label: "Cierre", title: "Tecnología que ordena lo cotidiano.", subtitle: "Equipo de 4 estudiantes · listos para hacer la primera prueba real.", side: { obj: "Equipo + frase memorable + pedido claro.", detail: "Terminar con una imagen del equipo, un pedido concreto y un “gracias” breve." }}
];

window.CHECKLIST_DATA = [
  "El problema se entiende en menos de 1 minuto",
  "El usuario objetivo está perfectamente claro",
  "La solución responde directamente al problema",
  "Hay mockups o capturas reales del producto",
  "No hay exceso de texto en las slides",
  "El modelo de negocio se entiende sin esfuerzo",
  "La competencia fue analizada con criterios",
  "La tecnología está explicada de forma simple",
  "El roadmap es realista y acotado",
  "Todos los integrantes saben qué decir y cuándo",
  "La presentación dura entre 7 y 10 minutos",
  "El cierre deja una idea fuerte y un pedido claro"
];

window.ERRORS_DATA = [
  { t: "Empezar por la tecnología", d: "Antes de hablar de stacks o IA, el público necesita entender qué problema resolvés." },
  { t: "Slides llenas de texto", d: "Si la slide se puede leer entera, el público te deja de escuchar a vos." },
  { t: "No mostrar el producto", d: "Sin capturas ni demo, queda como una idea, no como un proyecto." },
  { t: "Decir “no tenemos competencia”", d: "Siempre hay competencia: Excel, WhatsApp, o no hacer nada. Eso es competencia." },
  { t: "No practicar los tiempos", d: "El 80% de los pitches malos se quedan sin tiempo en la slide 6." },
  { t: "Leer toda la presentación", d: "Si vas a leer, mejor mandá el PDF. Hablá con la gente, no con la pantalla." },
  { t: "No explicar quién es el usuario", d: "“Es para todos” es lo mismo que decir “no sabemos para quién es”." },
  { t: "Prometer lo imposible", d: "Promesas infladas matan la credibilidad. Mejor decir menos y mostrar más." },
  { t: "No tener una demo visual", d: "Aunque sea un prototipo en Figma. Algo visual SIEMPRE." },
  { t: "Cerrar sin conclusión", d: "Terminar con “y bueno, eso” borra todo lo bueno que dijiste antes." }
];

window.TIPS_DATA = [
  "Hablá claro y pausado: 120 palabras/min como máximo.",
  "No leas las slides: usalas como apoyo visual, no como guion.",
  "Repartí bien los roles: cada uno habla de lo suyo.",
  "Practicá con cronómetro al menos 5 veces.",
  "Usá ejemplos concretos y específicos.",
  "Mostrá entusiasmo sin sobreactuar.",
  "Respondé con seguridad, sin inventar respuestas.",
  "Reconocé las limitaciones del proyecto con honestidad.",
  "Defendé la idea con fundamentos, no con frases hechas.",
  "Terminá con un “gracias” claro y mirando al jurado."
];

window.RUBRIC_DATA = [
  { criterio: "Claridad del problema", e: "Se entiende en menos de 1 minuto", b: "Se entiende parcialmente", a: "No queda claro" },
  { criterio: "Solución", e: "Responde directamente al problema", b: "Tiene relación parcial", a: "No resuelve el problema" },
  { criterio: "Producto", e: "Se muestra con claridad y flujo", b: "Se muestra poco o desordenado", a: "No se visualiza" },
  { criterio: "Modelo de negocio", e: "Es viable, claro y específico", b: "Es básico o genérico", a: "No está definido" },
  { criterio: "Presentación oral", e: "Clara, segura y bien repartida", b: "Aceptable con dudas", a: "Desordenada o leída" },
  { criterio: "Diseño visual", e: "Profesional y consistente", b: "Correcto pero plano", a: "Sobrecargado o inconsistente" },
  { criterio: "Trabajo en equipo", e: "Roles claros y complementarios", b: "Roles poco definidos", a: "No hay organización" }
];
