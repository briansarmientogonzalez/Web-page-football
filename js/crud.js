const form = document.getElementById('form-jugador');
const lista = document.getElementById('lista-jugadores');
const inputId = document.getElementById('jugador-id');
const inputNombre = document.getElementById('nombre');
const inputPosicion = document.getElementById('posicion');
const inputEquipo = document.getElementById('equipo');

// READ: Obtener datos de localStorage o iniciar array vacío
let jugadores = JSON.parse(localStorage.getItem('jugadores')) || [];

function guardarEnStorage() {
  localStorage.setItem('jugadores', JSON.stringify(jugadores));
}

function renderizarTabla() {
  lista.innerHTML = '';
  jugadores.forEach((jugador) => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td>${jugador.nombre}</td>
      <td>${jugador.posicion}</td>
      <td>${jugador.equipo}</td>
      <td>
        <button onclick="editarJugador(${jugador.id})">Editar</button>
        <button onclick="eliminarJugador(${jugador.id})">Eliminar</button>
      </td>
    `;
    lista.appendChild(fila);
  });
}

// CREATE & UPDATE: Guardar nuevo o actualizar existente
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = inputId.value;

  const datosJugador = {
    id: id ? Number(id) : Date.now(),
    nombre: inputNombre.value.trim(),
    posicion: inputPosicion.value.trim(),
    equipo: inputEquipo.value.trim()
  };

  if (id) {
    // Actualizar
    jugadores = jugadores.map(j => j.id === Number(id) ? datosJugador : j);
  } else {
    // Crear
    jugadores.push(datosJugador);
  }

  guardarEnStorage();
  renderizarTabla();
  form.reset();
  inputId.value = '';
});

// Preparar formulario para UPDATE
window.editarJugador = (id) => {
  const jugador = jugadores.find(j => j.id === id);
  if (!jugador) return;

  inputId.value = jugador.id;
  inputNombre.value = jugador.nombre;
  inputPosicion.value = jugador.posicion;
  inputEquipo.value = jugador.equipo;
};

// DELETE: Eliminar registro con confirmación
window.eliminarJugador = (id) => {
  if (!confirm('¿Seguro que quieres eliminar este registro?')) return;
  jugadores = jugadores.filter(j => j.id !== id);
  guardarEnStorage();
  renderizarTabla();
};

// Cargar datos al abrir la página
renderizarTabla();
