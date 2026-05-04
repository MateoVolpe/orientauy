let filtrosActivos = {
  area: [],
  duracion: [],
  dificultad: [],
  costo: [],
  modalidad: [],
  departamento: '',
  texto: ''
};

// Asignar IDs automáticamente
carreras.forEach((c, index) => {
  if(!c.id) c.id = 'carrera_' + index;
});

// Inicialización cuando carga el DOM
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  renderCounters();
});

function setupEventListeners() {
  // Configurar Chips (Área, Duración, Dificultad, Costo, Modalidad)
  const chips = document.querySelectorAll('.chip');
  chips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      const tipo = e.target.dataset.tipo;
      const valor = e.target.dataset.valor;
      toggleChip(e.target, tipo, valor);
    });
  });

  // Configurar Dropdown Departamento
  const deptoSelect = document.getElementById('filtro-depto');
  deptoSelect.addEventListener('change', (e) => {
    filtrosActivos.departamento = e.target.value;
    buscar();
  });

  // Configurar Buscador de Texto
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', (e) => {
    filtrosActivos.texto = e.target.value.toLowerCase();
    buscar();
  });

  // Botón Buscar principal
  const btnBuscar = document.getElementById('btn-buscar');
  btnBuscar.addEventListener('click', () => {
    buscar(true); // true = hacer scroll a resultados
  });

}

function toggleChip(chipElement, tipo, valor) {
  const isActivo = chipElement.classList.contains('activo');

  if (!isActivo) {
    // Activar chip
    chipElement.classList.add('activo');
    if (!filtrosActivos[tipo].includes(valor)) {
      filtrosActivos[tipo].push(valor);
    }
  } else {
    // Desactivar chip
    chipElement.classList.remove('activo');
    filtrosActivos[tipo] = filtrosActivos[tipo].filter(v => v !== valor);
  }
  
  // Búsqueda en tiempo real al tocar filtros
  buscar();
}

function buscar(scroll = false) {
  const resultados = carreras.filter(carrera => {
    // Filtro por Texto (busca en nombre, institucion y area)
    if (filtrosActivos.texto) {
      const texto = filtrosActivos.texto;
      const coincideNombre = carrera.nombre.toLowerCase().includes(texto);
      const coincideInst = carrera.institucion.toLowerCase().includes(texto);
      const coincideArea = carrera.area.toLowerCase().includes(texto);
      if (!coincideNombre && !coincideInst && !coincideArea) return false;
    }

    // Filtros por Arrays (Multi-Select)
    // Si el array de filtros de un tipo tiene elementos, comprobamos que la carrera cumpla con AL MENOS UNO de ellos
    if (filtrosActivos.area.length > 0 && !filtrosActivos.area.includes(carrera.area)) return false;
    if (filtrosActivos.duracion.length > 0 && !filtrosActivos.duracion.includes(carrera.duracion)) return false;
    if (filtrosActivos.dificultad.length > 0 && !filtrosActivos.dificultad.includes(carrera.dificultad)) return false;
    if (filtrosActivos.costo.length > 0 && !filtrosActivos.costo.includes(carrera.costo)) return false;
    
    // Si la carrera tiene modalidad definida y hay filtros de modalidad
    if (filtrosActivos.modalidad.length > 0) {
      const modalidadCarrera = carrera.modalidad || "Presencial"; // Default a Presencial si no tiene
      if (!filtrosActivos.modalidad.includes(modalidadCarrera)) return false;
    }

    // Filtro por Departamento
    if (filtrosActivos.departamento && !carrera.departamentos.includes(filtrosActivos.departamento)) return false;

    return true;
  });

  renderResultados(resultados, scroll);
}

function renderResultados(resultados, scroll) {
  const contenedor = document.getElementById('cards-container');
  const seccionResultados = document.getElementById('resultados');
  const countLabel = document.getElementById('count-label');

  contenedor.innerHTML = '';
  seccionResultados.classList.add('visible');

  countLabel.innerHTML = `<strong>${resultados.length}</strong> opciones encontradas`;

  if (resultados.length === 0) {
    contenedor.innerHTML = `
      <div class="no-resultados">
        <div class="no-res-icon">🔍</div>
        <h3>No encontramos resultados</h3>
        <p>Probá cambiando los filtros o buscando con otras palabras.</p>
      </div>
    `;
    return;
  }

  resultados.forEach((carrera, index) => {
    const card = crearCard(carrera, index);
    contenedor.appendChild(card);
  });

  if (scroll) {
    seccionResultados.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function crearCard(carrera, index) {
  const card = document.createElement('div');
  card.className = 'card';
  card.style.animationDelay = `${index * 0.05}s`;

  // Badge de costo
  const costoClass = carrera.costo === 'Gratis' ? 'badge-gratis' : 'badge-pago';
  
  // Imagen de la institución o fallback
  let imgSrc = carrera.imagen_inst || "https://via.placeholder.com/100x100?text=" + carrera.institucion.split(' ')[0];
  
  // Obtener algunos deptos para mostrar (máximo 3)
  const deptosPreview = carrera.departamentos.slice(0, 3).join(', ');
  const extraDeptos = carrera.departamentos.length > 3 ? ` +${carrera.departamentos.length - 3}` : '';

  card.innerHTML = `
    <div class="card-top">
      <span class="card-area">${carrera.area}</span>
      <span class="card-costo ${costoClass}">${carrera.costo}</span>
    </div>
    
    <div style="display: flex; gap: 1rem; align-items: flex-start; margin-bottom: 1rem;">
      <img src="${imgSrc}" alt="${carrera.institucion}" style="width: 50px; height: 50px; object-fit: contain; border-radius: 8px; background: white; padding: 4px; border: 1px solid #e2e8f0;">
      <div>
        <h3 class="card-title">${carrera.nombre}</h3>
        <div class="card-inst" style="margin-bottom:0; color: #64748b; font-weight:600;">
          ${carrera.institucion}
        </div>
      </div>
    </div>

    <div class="card-meta">
      <div class="meta-item">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        ${carrera.duracion}
      </div>
      <div class="meta-item location" title="${carrera.departamentos.join(', ')}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        ${deptosPreview}${extraDeptos}
      </div>
    </div>
    
    <a href="carrera.html?id=${carrera.id}" class="btn-saber-mas" style="display: block; text-align: center; margin-top: 1.5rem; width: 100%; padding: 0.8rem; background: transparent; border: 2px solid var(--accent); color: var(--accent); border-radius: var(--radius-md); font-weight: 600; cursor: pointer; transition: all 0.2s; text-decoration: none;">
      Saber más
    </a>
  `;

  return card;
}

// Estadísticas para el Hero
function renderCounters() {
  document.getElementById('stat-carreras').innerText = carreras.length;
  // Universidades únicas
  const unis = new Set(carreras.map(c => c.institucion));
  document.getElementById('stat-unis').innerText = unis.size;
}
