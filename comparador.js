// Asignar IDs automáticamente para asegurar sincronía
carreras.forEach((c, index) => {
  if(!c.id) c.id = 'carrera_' + index;
});

document.addEventListener('DOMContentLoaded', renderComparador);

function getSavedIds() {
  const saved = localStorage.getItem('compareList');
  return saved ? JSON.parse(saved) : [];
}

function removeCarrera(id) {
  let list = getSavedIds();
  list = list.filter(item => item !== id);
  localStorage.setItem('compareList', JSON.stringify(list));
  renderComparador();
}

function renderComparador() {
  const ids = getSavedIds();
  const wrapper = document.getElementById('table-wrapper');
  
  if (ids.length === 0) {
    wrapper.innerHTML = `
      <div class="empty-state">
        <h2>No seleccionaste ninguna carrera</h2>
        <p>Volvé al buscador y usá el botón "Comparar" en las carreras que te interesen.</p>
      </div>`;
    return;
  }
  
  // Buscar carreras en la BD
  const selectedCarreras = ids.map(id => carreras.find(c => c.id === id)).filter(Boolean);
  
  let html = `<table class="compare-table">`;
  
  // Fila de Cabecera (Logos y Títulos)
  html += `<tr><th>Carrera</th>`;
  selectedCarreras.forEach(c => {
    const imgSrc = c.imagen_inst || "https://via.placeholder.com/150x150?text=" + c.institucion.split(' ')[0];
    html += `
      <td>
        <img src="${imgSrc}" class="comp-img" alt="${c.institucion}">
        <div class="comp-tag">${c.area}</div>
        <h2 class="comp-title">${c.nombre}</h2>
        <div class="comp-inst">${c.institucion}</div>
        <a href="carrera.html?id=${c.id}" class="btn-saber-mas" style="padding: 0.5rem 1rem; font-size: 0.85rem;" target="_blank">Ficha completa</a>
      </td>
    `;
  });
  html += `</tr>`;
  
  // Duración
  html += `<tr><th>Duración</th>`;
  selectedCarreras.forEach(c => html += `<td>⏳ ${c.duracion}</td>`);
  html += `</tr>`;

  // Modalidad
  html += `<tr><th>Modalidad</th>`;
  selectedCarreras.forEach(c => html += `<td>📍 ${c.modalidad || "Presencial"}</td>`);
  html += `</tr>`;

  // Costo
  html += `<tr><th>Costo</th>`;
  selectedCarreras.forEach(c => html += `<td>💰 ${c.costo}</td>`);
  html += `</tr>`;

  // Salario
  html += `<tr><th>Salario Estimado</th>`;
  selectedCarreras.forEach(c => html += `<td>💵 ${c.salario || "No especificado"}</td>`);
  html += `</tr>`;

  // Perfil
  html += `<tr><th>Perfil Ideal</th>`;
  selectedCarreras.forEach(c => html += `<td>${c.perfil || "No especificado"}</td>`);
  html += `</tr>`;

  // Salida Laboral
  html += `<tr><th>Salida Laboral</th>`;
  selectedCarreras.forEach(c => html += `<td>${c.salida_laboral || "No especificado"}</td>`);
  html += `</tr>`;

  // Eliminar
  html += `<tr><th></th>`;
  selectedCarreras.forEach(c => html += `<td><button class="remove-btn" onclick="removeCarrera('${c.id}')">Eliminar de la lista</button></td>`);
  html += `</tr>`;

  html += `</table>`;
  wrapper.innerHTML = html;
}
