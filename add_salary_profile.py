import codecs
import re

with codecs.open('js/data.js', 'r', 'utf-8') as f:
    content = f.read()

def replacer(match):
    area = match.group(1)
    
    if "Tecnología" in area:
        salario = "$60.000 - $120.000+ (muy alta demanda)"
        perfil = "Es para vos si te gusta la lógica, resolver problemas complejos, estar frente a la computadora y aprender herramientas nuevas constantemente."
    elif "Agro" in area:
        salario = "$50.000 - $90.000 (depende de la zafra y puesto)"
        perfil = "Es para vos si disfrutas del trabajo al aire libre, el contacto con la naturaleza, los animales, y la gestión sustentable."
    elif "Salud" in area:
        salario = "$60.000 - $150.000+ (según especialización y guardias)"
        perfil = "Es para vos si tenés vocación de servicio, empatía, te interesa la ciencia, el bienestar y ayudar a las personas."
    elif "Negocios" in area:
        salario = "$50.000 - $100.000+ (gran potencial de crecimiento corporativo)"
        perfil = "Es para vos si te gusta organizar, liderar equipos, analizar datos financieros y gestionar proyectos comerciales."
    elif "Educación" in area:
        salario = "$45.000 - $75.000 (según cantidad de horas y antigüedad)"
        perfil = "Es para vos si tenés paciencia, vocación por enseñar, facilidad para comunicar ideas y acompañar el desarrollo humano."
    elif "Arte" in area or "Comunicación" in area:
        salario = "$40.000 - $80.000 (fuerte mercado freelance/independiente)"
        perfil = "Es para vos si sos una persona creativa, detallista, con sensibilidad estética y te gusta expresar ideas de forma visual o audiovisual."
    elif "Derecho" in area:
        salario = "$50.000 - $120.000+ (depende del estudio o sector público)"
        perfil = "Es para vos si te gusta leer muchísimo, debatir, analizar normas jurídicas, negociar y tenés facilidad de expresión oral."
    elif "Ciencias" in area:
        salario = "$50.000 - $90.000 (investigación, docencia o industria)"
        perfil = "Es para vos si sos muy curioso, meticuloso, analítico y te gusta el trabajo riguroso en laboratorio o investigación."
    else:
        salario = "$45.000 - $85.000 (estimado promedio)"
        perfil = "Es para vos si te gusta enfrentar desafíos, analizar información y trabajar de forma colaborativa para lograr objetivos."

    return f'area: "{area}",\n    salario: "{salario}",\n    perfil: "{perfil}"'

content = re.sub(r'area:\s*"(.*?)"', replacer, content)

with codecs.open('js/data.js', 'w', 'utf-8') as f:
    f.write(content)
print("Updated data.js with salario and perfil")
