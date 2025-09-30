const API_URL = './data/tareas.json';
const estado = document.getElementById('estado');
const lista = document.getElementById('lista-tareas');
const btn = document.getElementById('btn-recargar');
const secciones = document.querySelectorAll('.vista');
const botones = document.querySelectorAll('.menu__item');

function mostrarVista(id) {
  secciones.forEach(s => s.classList.toggle('is-hidden', s.id !== id));
  botones.forEach(b => b.classList.toggle('is-active', b.dataset.view === id));
}

function renderLista(tareas = []) {
  lista.innerHTML = tareas.map(t => `
    <li class="card">
      <h3>${t.titulo}</h3>
      <p>${t.descripcion}</p>
    </li>
  `).join('');
}

async function cargarTareas() {
  estado.textContent = 'Cargando…';
  try {
    // Fuerza ir a red para simular "contenido dinámico".
    const res = await fetch(API_URL, { cache: 'no-store' });
    const data = await res.json();
    renderLista(data.tareas);
    estado.textContent = 'Listo';
  } catch (e) {
    estado.textContent = 'Sin conexión. Mostrando datos guardados.';
    // Si no hay red, intenta desde caché (lo maneja el Service Worker)
    const cached = await caches.match(API_URL);
    if (cached) {
      const data = await cached.json();
      renderLista(data.tareas);
    } else {
      renderLista([]);
    }
  }
}

btn.addEventListener('click', cargarTareas);
botones.forEach(b => b.addEventListener('click', (e) => mostrarVista(e.currentTarget.dataset.view)));

// Estado inicial
mostrarVista('tareas');
cargarTareas();
