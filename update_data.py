import json
import codecs
import re

with codecs.open('js/data.js', 'r', 'utf-8') as f:
    content = f.read()

# Replace all wikimedia links back to official ones
img_map = {
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Logo_de_la_Universidad_de_la_Rep%C3%BAblica_%28Uruguay%29.svg/1024px-Logo_de_la_Universidad_de_la_Rep%C3%BAblica_%28Uruguay%29.svg.png': 'https://udelar.edu.uy/portal/wp-content/uploads/sites/48/2020/03/Logo-Udelar-300x300.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Logo_UTEC_Uruguay.png/800px-Logo_UTEC_Uruguay.png': 'https://utec.edu.uy/images/utec-logo.svg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Logo_Universidad_ORT_Uruguay.svg/1024px-Logo_Universidad_ORT_Uruguay.svg.png': 'https://www.ort.edu.uy/fi/images/logo_ort.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/800px-Logo_de_la_UTU.png': 'https://www.utu.edu.uy/sites/utu.edu.uy/files/2021-04/Logo%20UTU_0.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Logo_Universidad_Cat%C3%B3lica_del_Uruguay.svg/1024px-Logo_Universidad_Cat%C3%B3lica_del_Uruguay.svg.png': 'https://ucu.edu.uy/sites/all/themes/ucu/logo.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Logo_de_la_Universidad_de_Montevideo.svg/1024px-Logo_de_la_Universidad_de_Montevideo.svg.png': 'https://um.edu.uy/themes/custom/um/logo.svg'
}

for old_url, new_url in img_map.items():
    content = content.replace(old_url, new_url)

# Add more careers
new_careers = """  },
  {
    nombre: "Licenciatura en Análisis Alimentario",
    institucion: "UTEC - Instituto Tecnológico Regional Suroeste",
    area: "Ciencias",
    duracion: "4 años",
    dificultad: "Moderada",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Paysandú"],
    imagen_inst: "https://utec.edu.uy/images/utec-logo.svg",
    link: "https://utec.edu.uy/es/carrera/licenciatura-en-analisis-alimentario/",
    descripcion: "Forma profesionales capacitados para el análisis de calidad, desarrollo e innovación en la industria alimentaria.",
    salida_laboral: "Laboratorios de control de calidad, industrias alimenticias, investigación y desarrollo de nuevos productos.",
    materias_predominantes: "Química de Alimentos, Microbiología, Procesos Industriales, Análisis Instrumental.",
    materias_no_predominantes: "Historia, ciencias políticas, literatura."
  },
  {
    nombre: "Ingeniería en Mecatrónica",
    institucion: "UTEC - Instituto Tecnológico Regional Suroeste",
    area: "Tecnología",
    duracion: "5 años",
    dificultad: "Exigente",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Río Negro"],
    imagen_inst: "https://utec.edu.uy/images/utec-logo.svg",
    link: "https://utec.edu.uy/es/carrera/ingenieria-en-mecatronica/",
    descripcion: "Integra conocimientos de mecánica, electrónica y sistemas de control informático para el diseño de sistemas automatizados.",
    salida_laboral: "Automatización industrial, robótica, mantenimiento electromecánico en plantas industriales, diseño de sistemas.",
    materias_predominantes: "Física, Cálculo, Electrónica, Robótica, Sistemas de Control.",
    materias_no_predominantes: "Biología, anatomía, ciencias sociales."
  },
  {
    nombre: "Ingeniería en Logística",
    institucion: "UTEC - Instituto Tecnológico Regional Norte",
    area: "Negocios",
    duracion: "5 años",
    dificultad: "Exigente",
    costo: "Gratis",
    modalidad: "Híbrido",
    departamentos: ["Rivera"],
    imagen_inst: "https://utec.edu.uy/images/utec-logo.svg",
    link: "https://utec.edu.uy/es/carrera/ingenieria-en-logistica/",
    descripcion: "Formación en el diseño, análisis y optimización de cadenas de suministro, transporte y redes de distribución.",
    salida_laboral: "Gerencia de operaciones, dirección de logística en puertos, analista de supply chain internacional.",
    materias_predominantes: "Optimización de Operaciones, Transporte, Matemáticas, Gestión de Proyectos, Economía.",
    materias_no_predominantes: "Ciencias médicas, química orgánica, arte."
  },
  {
    nombre: "Arquitectura",
    institucion: "UdelaR - Facultad de Arquitectura, Diseño y Urbanismo (FADU)",
    area: "Arte y diseño",
    duracion: "5+ años",
    dificultad: "Exigente",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Montevideo"],
    imagen_inst: "https://udelar.edu.uy/portal/wp-content/uploads/sites/48/2020/03/Logo-Udelar-300x300.png",
    link: "https://fadu.edu.uy/",
    descripcion: "Forma profesionales para el diseño y construcción del hábitat humano, abarcando desde edificios hasta planificación urbana.",
    salida_laboral: "Estudios de arquitectura, diseño urbano, sector público, empresas constructoras.",
    materias_predominantes: "Taller de Proyecto, Historia de la Arquitectura, Estructuras, Matemáticas, Medios de Representación.",
    materias_no_predominantes: "Química, biología médica, contabilidad avanzada."
  },
  {
    nombre: "Veterinaria",
    institucion: "UdelaR - Facultad de Veterinaria",
    area: "Agro",
    duracion: "5+ años",
    dificultad: "Exigente",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Montevideo", "Paysandú", "Salto"],
    imagen_inst: "https://udelar.edu.uy/portal/wp-content/uploads/sites/48/2020/03/Logo-Udelar-300x300.png",
    link: "https://www.fvet.edu.uy/",
    descripcion: "Formación en salud, producción y bienestar animal, incluyendo prevención y tratamiento de enfermedades en diversas especies.",
    salida_laboral: "Clínicas veterinarias, asesoría en producción animal y predios agropecuarios, control bromatológico.",
    materias_predominantes: "Anatomía Animal, Fisiología, Patología, Producción Animal, Clínica Quirúrgica.",
    materias_no_predominantes: "Programación de software, matemáticas complejas, historia contemporánea."
  },
  {
    nombre: "Relaciones Internacionales",
    institucion: "UdelaR - Facultad de Derecho",
    area: "Derecho",
    duracion: "4 años",
    dificultad: "Moderada",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Montevideo"],
    imagen_inst: "https://udelar.edu.uy/portal/wp-content/uploads/sites/48/2020/03/Logo-Udelar-300x300.png",
    link: "https://www.fder.edu.uy/",
    descripcion: "Análisis del sistema internacional, diplomacia, comercio exterior y resolución de conflictos entre estados y organizaciones.",
    salida_laboral: "Diplomacia, consultoría en comercio internacional, ONGs, organismos internacionales (ONU, OEA).",
    materias_predominantes: "Derecho Internacional, Historia de las Relaciones Internacionales, Economía, Ciencia Política.",
    materias_no_predominantes: "Física, matemáticas avanzadas, programación."
  },
  {
    nombre: "Ingeniería en Inteligencia Artificial",
    institucion: "UCU - Facultad de Ingeniería y Tecnologías",
    area: "Tecnología",
    duracion: "4 años",
    dificultad: "Exigente",
    costo: "Pago",
    modalidad: "Presencial",
    departamentos: ["Montevideo"],
    imagen_inst: "https://ucu.edu.uy/sites/all/themes/ucu/logo.png",
    link: "https://ucu.edu.uy/es/inteligencia-artificial",
    descripcion: "Carrera pionera enfocada en el diseño de algoritmos de machine learning, ciencia de datos y redes neuronales.",
    salida_laboral: "Ingeniero de IA, científico de datos, consultoría tecnológica, automatización avanzada en corporaciones.",
    materias_predominantes: "Matemática Aplicada, Machine Learning, Programación, Estadística, Lógica Computacional.",
    materias_no_predominantes: "Ciencias de la salud, biología, diseño gráfico."
  },
  {
    nombre: "Odontología",
    institucion: "UCU - Facultad de Ciencias de la Salud",
    area: "Salud",
    duracion: "5 años",
    dificultad: "Exigente",
    costo: "Pago",
    modalidad: "Presencial",
    departamentos: ["Montevideo"],
    imagen_inst: "https://ucu.edu.uy/sites/all/themes/ucu/logo.png",
    link: "https://ucu.edu.uy/es/odontologia",
    descripcion: "Formación clínica y teórica para el diagnóstico, prevención y tratamiento de enfermedades del sistema estomatognático.",
    salida_laboral: "Consultorios privados, clínicas odontológicas, salud pública, investigación.",
    materias_predominantes: "Anatomía, Práctica Odontológica Clínica, Materiales Dentales, Radiología, Patología.",
    materias_no_predominantes: "Programación, matemáticas avanzadas, economía."
  },
  {
    nombre: "Licenciatura en Animación y Videojuegos",
    institucion: "Universidad ORT - Fac. de Comunicación y Diseño",
    area: "Arte y diseño",
    duracion: "4 años",
    dificultad: "Moderada",
    costo: "Pago",
    modalidad: "Presencial",
    departamentos: ["Montevideo"],
    imagen_inst: "https://www.ort.edu.uy/fi/images/logo_ort.png",
    link: "https://fad.ort.edu.uy/licenciatura-en-animacion-y-videojuegos",
    descripcion: "Desarrollo integral de proyectos interactivos, modelado 3D, animación y programación de mecánicas de juego.",
    salida_laboral: "Estudios de desarrollo de videojuegos, productoras de animación, efectos visuales (VFX) y simuladores.",
    materias_predominantes: "Animación 3D, Programación de Videojuegos, Game Design, Arte Digital, Narrativa Interactiva.",
    materias_no_predominantes: "Química, contabilidad, derecho."
  },
  {
    nombre: "Tecnólogo Cárnico",
    institucion: "UTU - Escuela Agraria Tacuarembó",
    area: "Agro",
    duracion: "3 años",
    dificultad: "Moderada",
    costo: "Gratis",
    modalidad: "Presencial",
    departamentos: ["Tacuarembó"],
    imagen_inst: "https://www.utu.edu.uy/sites/utu.edu.uy/files/2021-04/Logo%20UTU_0.png",
    link: "https://www.utu.edu.uy/",
    descripcion: "Especialización en el procesamiento, calidad y comercialización de productos cárnicos e industria frigorífica.",
    salida_laboral: "Industria frigorífica, control de calidad en plantas procesadoras, inspección técnica, exportación.",
    materias_predominantes: "Tecnología de la Carne, Microbiología de Alimentos, Higiene y Seguridad Industrial, Nutrición Animal.",
    materias_no_predominantes: "Programación web, ciencias sociales teóricas, historia."
  }
];"""

content = content.replace("  }\n];", new_careers)

with codecs.open('js/data.js', 'w', 'utf-8') as f:
    f.write(content)
