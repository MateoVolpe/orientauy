// Asignar IDs automáticamente para asegurar sincronía con data.js
carreras.forEach((c, index) => {
  if(!c.id) c.id = 'carrera_' + index;
});

let currentStep = 1;
const totalSteps = 4;

let userScores = {
  "Tecnología": 0,
  "Agro": 0,
  "Salud": 0,
  "Educación": 0,
  "Negocios": 0,
  "Derecho": 0,
  "Arte y diseño": 0,
  "Comunicación": 0,
  "Ciencias": 0
};

let userDurationPref = 'todas';

document.addEventListener('DOMContentLoaded', () => {
  const blocks = document.querySelectorAll('.question-block');
  const fill = document.getElementById('progress-fill');
  
  function updateProgress() {
    const percent = ((currentStep - 1) / totalSteps) * 100;
    fill.style.width = percent + '%';
  }
  
  blocks.forEach(block => {
    const btns = block.querySelectorAll('.option-btn');
    btns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.target;
        
        // Logica de puntaje
        if(target.dataset.penalize) {
          const areas = target.dataset.penalize.split(',');
          areas.forEach(a => { if(userScores[a] !== undefined) userScores[a] -= 2; });
        }
        
        if(target.dataset.boost) {
          const areas = target.dataset.boost.split(',');
          areas.forEach(a => { if(userScores[a] !== undefined) userScores[a] += 3; });
        }
        
        if(target.dataset.duration) {
          userDurationPref = target.dataset.duration;
        }

        // Avanzar
        block.classList.remove('active');
        currentStep++;
        
        if(currentStep > totalSteps) {
          fill.style.width = '100%';
          setTimeout(showResults, 400); // Pequeña pausa para ver la barra llenar
        } else {
          document.querySelector(`.question-block[data-step="${currentStep}"]`).classList.add('active');
          updateProgress();
        }
      });
    });
  });
  
  updateProgress();
});

function showResults() {
  document.getElementById('test-header').style.display = 'none';
  document.getElementById('progress-bar-container').style.display = 'none';
  document.getElementById('test-questions').style.display = 'none';
  document.getElementById('test-results').style.display = 'block';
  
  // Evaluar carreras
  let scoredCarreras = carreras.map(c => {
    let score = userScores[c.area] || 0;
    
    // Penalizar si la duración no coincide y hay preferencia
    const isLarga = c.duracion.includes('4') || c.duracion.includes('5');
    if (userDurationPref === 'corta' && isLarga) {
      score -= 3;
    } else if (userDurationPref === 'larga' && !isLarga) {
      score -= 3;
    }
    
    return { ...c, testScore: score };
  });
  
  // Ordenar de mayor a menor puntaje
  scoredCarreras.sort((a, b) => b.testScore - a.testScore);
  
  // Tomar el top 3
  const top3 = scoredCarreras.slice(0, 3);
  
  const grid = document.getElementById('results-grid');
  grid.innerHTML = '';
  
  top3.forEach(carrera => {
    const card = document.createElement('div');
    card.className = 'card';
    
    // Reutilizar la misma lógica de imagen que main.js
    const imgSrc = carrera.imagen_inst || "https://via.placeholder.com/150x150?text=" + carrera.institucion.split(' ')[0];
    
    card.innerHTML = `
      <div class="card-header">
        <img src="${imgSrc}" alt="${carrera.institucion}" class="card-inst-img">
        <div class="card-area">${carrera.area}</div>
      </div>
      <h3 class="card-title">${carrera.nombre}</h3>
      <p class="card-inst">${carrera.institucion}</p>
      
      <div style="font-size:0.95rem; color:var(--text); margin-bottom: 1.5rem; border-top: 1px solid var(--border); padding-top:1rem; flex-grow: 1;">
        <p style="margin-bottom:0.5rem"><strong>El perfil:</strong> ${carrera.perfil || carrera.descripcion.substring(0,80) + '...'}</p>
        <p style="margin-bottom:0.5rem"><strong>De qué trabajás:</strong> ${carrera.salida_laboral.substring(0, 80)}...</p>
      </div>
      
      <div class="card-meta">
        <div class="meta-item"><span title="Duración">⏳</span> ${carrera.duracion}</div>
        <div class="meta-item"><span title="Modalidad">📍</span> ${carrera.modalidad || "Presencial"}</div>
      </div>
      
      <div class="card-footer">
        <a href="carrera.html?id=${carrera.id}" class="btn-saber-mas" target="_blank">Ver Detalles Completos</a>
      </div>
    `;
    grid.appendChild(card);
  });
}
