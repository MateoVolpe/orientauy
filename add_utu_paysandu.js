const fs = require('fs');
let data = fs.readFileSync('js/data.js', 'utf8');

// Replace "const carreras = [" with "var carreras = [" to use eval
eval(data.replace('const carreras = ', 'var carreras = '));

const nuevosCursos = [
  {
    nombre: "BT Química (Ciencias y Tecnologías de Laboratorio)",
    institucion: "UTU - Polo Educativo Tecnológico Paysandú",
    area: "Ciencias",
    duracion: "3 años",
    dificultad: "Moderada",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png",
    link: "https://polotecnologicopaysandu.edu.uy",
    descripcion: "Bachillerato Tecnológico orientado al trabajo en laboratorios químicos, análisis de muestras y procesos industriales.",
    salida_laboral: "Auxiliar o técnico de laboratorio en industrias químicas, farmacéuticas, alimenticias o centros de investigación.",
    materias_predominantes: "Química General, Química Analítica, Operaciones de Laboratorio, Física, Matemáticas.",
    materias_no_predominantes: "Historia del arte, ciencias sociales, diseño gráfico."
  },
  {
    nombre: "CTT Agrícola Ganadera",
    institucion: "UTU - Polo Educativo Tecnológico Paysandú",
    area: "Agro",
    duracion: "2 años",
    dificultad: "Accesible",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png",
    link: "https://polotecnologicopaysandu.edu.uy",
    descripcion: "Curso Técnico Terciario enfocado en la producción agrícola y ganadera, con un fuerte componente práctico en el manejo de tecnología aplicada al campo.",
    salida_laboral: "Técnico en establecimientos rurales, asesor de producción agrícola-ganadera, gestión de recursos naturales.",
    materias_predominantes: "Producción Vegetal, Producción Animal, Gestión Agropecuaria, Maquinaria Agrícola.",
    materias_no_predominantes: "Programación avanzada, humanidades, medicina."
  },
  {
    nombre: "Tecnólogo en Biotecnología",
    institucion: "UTU - Polo Educativo Tecnológico Paysandú",
    area: "Ciencias",
    duracion: "3 años",
    dificultad: "Exigente",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png",
    link: "https://polotecnologicopaysandu.edu.uy",
    descripcion: "Carrera orientada al uso de sistemas biológicos y organismos vivos para desarrollar o crear productos, con aplicaciones en agro, salud e industria.",
    salida_laboral: "Investigación y desarrollo en laboratorios biotecnológicos, control de calidad alimentaria y farmacéutica, producción de bioinsumos.",
    materias_predominantes: "Biología Celular, Genética, Microbiología, Bioquímica, Procesos Biotecnológicos.",
    materias_no_predominantes: "Arquitectura, contabilidad financiera, derecho."
  },
  {
    nombre: "BTP Comercio y Logística",
    institucion: "UTU - Polo Educativo Tecnológico Paysandú",
    area: "Negocios",
    duracion: "3 años",
    dificultad: "Accesible",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png",
    link: "https://polotecnologicopaysandu.edu.uy",
    descripcion: "Bachillerato Técnico Profesional que prepara para la gestión administrativa, comercial y el manejo de cadenas de suministro (logística).",
    salida_laboral: "Auxiliar administrativo, control de stock, asistente en empresas de transporte y logística, atención al cliente.",
    materias_predominantes: "Administración, Logística Básica, Contabilidad, Informática Aplicada.",
    materias_no_predominantes: "Física cuántica, biología, química."
  },
  {
    nombre: "Ingeniero Tecnológico Prevencionista",
    institucion: "UTU - Polo Educativo Tecnológico Paysandú",
    area: "Salud",
    duracion: "4 años",
    dificultad: "Exigente",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png",
    link: "https://polotecnologicopaysandu.edu.uy",
    descripcion: "Carrera de nivel de ingeniería enfocada en la salud ocupacional, higiene industrial y prevención de riesgos laborales en empresas y obras.",
    salida_laboral: "Asesor en prevención de riesgos, técnico prevencionista en obras de construcción o plantas industriales, auditorías de seguridad.",
    materias_predominantes: "Seguridad Industrial, Higiene Ocupacional, Ergonomía, Legislación Laboral, Física, Química.",
    materias_no_predominantes: "Diseño gráfico, historia del arte, programación de software."
  },
  {
    nombre: "CTT Forestal",
    institucion: "UTU - Polo Educativo Tecnológico Paysandú",
    area: "Agro",
    duracion: "2 años",
    dificultad: "Accesible",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png",
    link: "https://polotecnologicopaysandu.edu.uy",
    descripcion: "Curso Técnico Terciario enfocado en el manejo, explotación y conservación de recursos forestales.",
    salida_laboral: "Gestión de viveros forestales, supervisión de plantaciones y cosecha forestal, trabajo en empresas celulósicas o madereras.",
    materias_predominantes: "Silvicultura, Manejo Forestal, Botánica, Maquinaria Forestal.",
    materias_no_predominantes: "Medicina humana, derecho penal, informática avanzada."
  },
  {
    nombre: "BTP Bienestar y Salud",
    institucion: "UTU - Polo Educativo Tecnológico Paysandú",
    area: "Salud",
    duracion: "3 años",
    dificultad: "Accesible",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png",
    link: "https://polotecnologicopaysandu.edu.uy",
    descripcion: "Bachillerato Técnico Profesional que aborda temáticas de promoción de la salud, cuidados básicos y calidad de vida.",
    salida_laboral: "Asistente en centros de salud, promoción comunitaria, cuidados de primer nivel.",
    materias_predominantes: "Biología Humana, Educación para la Salud, Primeros Auxilios, Psicología Básica.",
    materias_no_predominantes: "Matemáticas avanzadas, física, ingeniería."
  },
  {
    nombre: "CTT Conservación y Gestión de Áreas Naturales",
    institucion: "UTU - Polo Educativo Tecnológico Paysandú",
    area: "Agro",
    duracion: "2 años",
    dificultad: "Moderada",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png",
    link: "https://polotecnologicopaysandu.edu.uy",
    descripcion: "Curso Técnico Terciario especializado en la protección de la biodiversidad y el manejo sustentable de reservas y parques naturales.",
    salida_laboral: "Guardaparques, técnico en áreas protegidas (SNAP), educación ambiental, proyectos de conservación ecológica.",
    materias_predominantes: "Ecología, Conservación de Biodiversidad, Educación Ambiental, Geografía Física.",
    materias_no_predominantes: "Finanzas corporativas, programación, medicina."
  },
  {
    nombre: "CTT Logística",
    institucion: "UTU - Polo Educativo Tecnológico Paysandú",
    area: "Negocios",
    duracion: "2 años",
    dificultad: "Moderada",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png",
    link: "https://polotecnologicopaysandu.edu.uy",
    descripcion: "Curso Técnico Terciario que profundiza en la gestión eficiente de la cadena de suministros, transporte y almacenamiento.",
    salida_laboral: "Supervisor de centros de distribución, coordinador de transporte de cargas, analista de supply chain en puertos o zonas francas.",
    materias_predominantes: "Gestión de Cadena de Suministro, Transporte, Almacenamiento, Administración, Comercio Exterior.",
    materias_no_predominantes: "Biología, química, historia."
  },
  {
    nombre: "Especialización: Logística en Transporte Carretero y Ferroviario",
    institucion: "UTU - Polo Educativo Tecnológico Paysandú",
    area: "Negocios",
    duracion: "1 año",
    dificultad: "Moderada",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png",
    link: "https://polotecnologicopaysandu.edu.uy",
    descripcion: "Curso de especialización para perfeccionar habilidades en el ruteo y gestión de flotas terrestres y ferroviarias.",
    salida_laboral: "Gestor de flotas de camiones, planificador de rutas terrestres y ferroviarias, experto en normativas de transporte.",
    materias_predominantes: "Gestión de Flotas, Normativa de Transporte, Logística Ferroviaria, Costos de Transporte.",
    materias_no_predominantes: "Ciencias de la salud, artes, diseño."
  }
];

nuevosCursos.forEach(curso => {
  // Check if exists roughly by name
  const exists = carreras.some(c => c.nombre === curso.nombre && c.institucion.includes('Paysandú'));
  if (!exists) {
    carreras.push(curso);
  }
});

const output = 'const carreras = ' + JSON.stringify(carreras, null, 2) + ';\n';
fs.writeFileSync('js/data.js', output);
